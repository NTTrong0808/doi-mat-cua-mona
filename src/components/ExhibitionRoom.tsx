import React, { useEffect, useState } from 'react';
import {
  BookmarkCheck,
  BookmarkPlus,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  EyeOff,
  GitBranch,
  PenLine,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { Artwork, MUSEUM_WINGS } from '../data/artworks';
import { ARTWORK_CONTEXTS } from '../data/context';
import { ArtworkVisual } from './ArtworkVisual';

interface ExhibitionRoomProps {
  artwork: Artwork;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  isImprinted: boolean;
  onToggleImprint: (id: string) => void;
  note: string;
  onUpdateNote: (id: string, note: string) => void;
}

type StoryTab = 'context' | 'story' | 'meaning' | 'lesson';

function renderItalicized(text: string): React.ReactNode[] {
  const parts = text.split(/(\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={idx}>{part.slice(1, -1)}</em>;
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export const ExhibitionRoom: React.FC<ExhibitionRoomProps> = ({
  artwork,
  onClose,
  onPrev,
  onNext,
  isImprinted,
  onToggleImprint,
  note,
  onUpdateNote,
}) => {
  const [activeTab, setActiveTab] = useState<StoryTab>('context');
  const [eyesClosed, setEyesClosed] = useState(false);
  const [activeHotspotIdx, setActiveHotspotIdx] = useState<number | null>(0);

  const wing = MUSEUM_WINGS.find((w) => w.id === artwork.museumId);
  const ctx = ARTWORK_CONTEXTS[artwork.id];

  // Reset local view state when switching artworks
  useEffect(() => {
    setEyesClosed(false);
    setActiveHotspotIdx(0);
  }, [artwork.id]);

  // Keyboard shortcuts: Escape, Left, Right
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target && (target.tagName === 'TEXTAREA' || target.tagName === 'INPUT')) {
        return;
      }
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose, onPrev, onNext]);

  const activeHotspot =
    activeHotspotIdx !== null ? artwork.hotspots[activeHotspotIdx] : null;

  return (
    <div
      className="viewing-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={artwork.titleVi}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="viewing-room">
        {/* LEFT: FRAMED ARTWORK STAGE */}
        <div className="viewing-stage">
          <div className="viewing-stage-top">
            <span className="stage-tag">
              TUẦN {String(artwork.week).padStart(2, '0')} · {wing?.frenchName}
            </span>
            <button
              className={`nav-pill ${eyesClosed ? 'nav-pill--gold' : ''}`}
              onClick={() => setEyesClosed((prev) => !prev)}
              title="Trải nghiệm bài tập của Dadé: nhắm mắt lại xem bức tranh còn sống trong tâm trí bạn không"
            >
              {eyesClosed ? <Eye size={15} /> : <EyeOff size={15} />}
              {eyesClosed ? 'Mở mắt nhìn lại' : 'Nhắm mắt ghi nhớ'}
            </button>
          </div>

          <div className="viewing-canvas-wrap">
            <div className="viewing-canvas-inner">
              <ArtworkVisual artwork={artwork} interactive />

              {/* Interactive Curator Hotspots */}
              {!eyesClosed &&
                artwork.hotspots.map((spot, idx) => (
                  <button
                    key={spot.label}
                    className={`hotspot-pin ${
                      activeHotspotIdx === idx ? 'hotspot-pin--active' : ''
                    }`}
                    style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                    onClick={() =>
                      setActiveHotspotIdx(activeHotspotIdx === idx ? null : idx)
                    }
                    title={spot.label}
                  >
                    {idx + 1}
                  </button>
                ))}

              {/* Mona's Eyes: Close Eyes Overlay */}
              {eyesClosed && (
                <div className="mona-darkness-overlay">
                  <span className="darkness-eyebrow">
                    Nghi thức của Dadé · Nhắm mắt lại
                  </span>
                  <p className="darkness-anchor">“{artwork.memoryAnchor}”</p>
                  <p className="darkness-prompt">
                    Hãy nhắm mắt trong vài giây. Bạn có còn nhìn thấy ánh sáng,
                    bố cục và cảm xúc của tác phẩm này sống dậy bên trong tâm trí
                    mình không?
                  </p>
                  <button
                    className="btn-secondary"
                    onClick={() => setEyesClosed(false)}
                  >
                    <Eye size={16} /> Mở mắt đón ánh sáng
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Hotspot Whisper Box */}
          {!eyesClosed && activeHotspot && (
            <div className="hotspot-bubble">
              <strong>
                Điểm nhìn {activeHotspotIdx! + 1} — {activeHotspot.label}:
              </strong>
              {activeHotspot.whisper}
            </div>
          )}

          <div className="viewing-stage-controls" style={{ marginTop: '0.9rem' }}>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                color: 'var(--text-muted)',
              }}
            >
              {artwork.medium}
            </span>
            <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
              {artwork.palette.map((hex) => (
                <span
                  key={hex}
                  title={`Bảng màu tác phẩm: ${hex}`}
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: '50%',
                    background: hex,
                    border: '1px solid rgba(255,255,255,0.2)',
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT: EDITORIAL STORYTELLING PANEL */}
        <div className="viewing-editorial">
          <div className="editorial-header">
            <div>
              <h2 className="editorial-title">{artwork.titleVi}</h2>
              <p className="editorial-original">{artwork.titleOriginal}</p>
              <p className="editorial-artist-line">
                {artwork.artist} · {artwork.year}
              </p>
              {ctx && <p className="editorial-era-badge">{ctx.era}</p>}
            </div>
            <button
              className="close-btn"
              onClick={onClose}
              aria-label="Đóng phòng tranh"
            >
              <X size={18} />
            </button>
          </div>

          <blockquote className="dade-quote-box">
            <span className="dade-quote-label">Lời thì thầm của ông ngoại Dadé</span>
            {renderItalicized(artwork.dadeQuote)}
          </blockquote>

          {/* 4 Logical Storytelling Tabs */}
          <div className="story-tabs story-tabs--four" role="tablist">
            <button
              role="tab"
              aria-selected={activeTab === 'context'}
              className={`story-tab ${activeTab === 'context' ? 'story-tab--active' : ''}`}
              onClick={() => setActiveTab('context')}
            >
              Tác giả & Thời kỳ
            </button>
            <button
              role="tab"
              aria-selected={activeTab === 'story'}
              className={`story-tab ${activeTab === 'story' ? 'story-tab--active' : ''}`}
              onClick={() => setActiveTab('story')}
            >
              Câu chuyện
            </button>
            <button
              role="tab"
              aria-selected={activeTab === 'meaning'}
              className={`story-tab ${
                activeTab === 'meaning' ? 'story-tab--active' : ''
              }`}
              onClick={() => setActiveTab('meaning')}
            >
              Giải mã tranh
            </button>
            <button
              role="tab"
              aria-selected={activeTab === 'lesson'}
              className={`story-tab ${
                activeTab === 'lesson' ? 'story-tab--active' : ''
              }`}
              onClick={() => setActiveTab('lesson')}
            >
              Bài học
            </button>
          </div>

          {activeTab === 'context' && ctx && (
            <div className="context-stack">
              <div className="context-block">
                <div className="context-block-label">
                  <User size={13} /> Sơ lược tác giả
                </div>
                <p className="context-block-text">{renderItalicized(ctx.artistBio)}</p>
              </div>
              <div className="context-block">
                <div className="context-block-label">
                  <Clock size={13} /> Bối cảnh thời kỳ vẽ
                </div>
                <p className="context-block-text">{renderItalicized(ctx.historicalContext)}</p>
              </div>
              <div className="context-block context-block--link">
                <div className="context-block-label">
                  <GitBranch size={13} /> Mạch liên kết trong sách
                </div>
                <p className="context-block-text">{renderItalicized(ctx.bookConnection)}</p>
              </div>
            </div>
          )}

          {activeTab === 'story' && (
            <p className="story-body">{renderItalicized(artwork.shortStory)}</p>
          )}

          {activeTab === 'meaning' && (
            <p className="story-body">{renderItalicized(artwork.meaning)}</p>
          )}

          {activeTab === 'lesson' && (
            <div>
              <div className="lesson-highlight-card">
                <div className="lesson-highlight-title">
                  <Sparkles
                    size={12}
                    style={{ display: 'inline', marginRight: 6, verticalAlign: '-1px' }}
                  />
                  Bài học cốt lõi
                </div>
                <div className="lesson-highlight-text">{artwork.lessonTagline}</div>
              </div>
              <p className="story-body">{renderItalicized(artwork.lesson)}</p>
            </div>
          )}

          {/* Personal Reflection & Imprint */}
          <div className="memory-note-box">
            <div className="memory-note-header">
              <span className="memory-note-label">
                <PenLine size={13} /> Ghi chú ký ức của riêng bạn (tự động lưu)
              </span>
              <button
                className={`nav-pill ${isImprinted ? 'nav-pill--gold' : ''}`}
                onClick={() => onToggleImprint(artwork.id)}
              >
                {isImprinted ? <BookmarkCheck size={14} /> : <BookmarkPlus size={14} />}
                {isImprinted ? 'Đã khắc ghi' : 'Khắc ghi bức này'}
              </button>
            </div>

            <textarea
              className="memory-textarea"
              placeholder="Bức tranh này gợi nhắc cho bạn kỷ niệm hay suy nghĩ nào về cuốn sách Đôi mắt của Mona?..."
              value={note}
              onChange={(e) => onUpdateNote(artwork.id, e.target.value)}
            />

            <div className="viewing-footer-nav">
              <button className="nav-pill" onClick={onPrev}>
                <ChevronLeft size={15} /> Bức trước
              </button>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  color: 'var(--text-muted)',
                }}
              >
                Dùng phím ← / → để dạo tranh
              </span>
              <button className="nav-pill" onClick={onNext}>
                Bức tiếp <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
