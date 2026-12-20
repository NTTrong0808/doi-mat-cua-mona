import React, { useState } from 'react';
import { BookOpen, Shuffle, Sparkles, X } from 'lucide-react';
import { Artwork, MUSEUM_WINGS } from '../data/artworks';

interface MemoryDeckModalProps {
  artworks: Artwork[];
  imprintedIds: string[];
  onClose: () => void;
  onSelectArtwork: (artwork: Artwork) => void;
}

export const MemoryDeckModal: React.FC<MemoryDeckModalProps> = ({
  artworks,
  imprintedIds,
  onClose,
  onSelectArtwork,
}) => {
  const [mode, setMode] = useState<'draw' | 'index'>('draw');
  const [drawn, setDrawn] = useState<Artwork>(
    () => artworks[Math.floor(Math.random() * artworks.length)]
  );

  const drawAnother = () => {
    const others = artworks.filter((a) => a.id !== drawn.id);
    const next = others[Math.floor(Math.random() * others.length)] ?? drawn;
    setDrawn(next);
  };

  const wingName = (museumId: Artwork['museumId']) =>
    MUSEUM_WINGS.find((w) => w.id === museumId)?.name ?? '';

  return (
    <div
      className="viewing-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Sổ tay ký ức & Rút thẻ bài học"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="deck-modal">
        <div className="editorial-header" style={{ marginBottom: '1rem' }}>
          <div>
            <span className="stage-tag">SỔ TAY GỢI NHỚ · ĐÔI MẮT CỦA MONA</span>
            <h2 className="editorial-title" style={{ marginTop: '0.25rem' }}>
              Ôn lại bài học của 52 chiều thứ Tư
            </h2>
          </div>
          <button className="close-btn" onClick={onClose} aria-label="Đóng">
            <X size={18} />
          </button>
        </div>

        <div className="story-tabs" style={{ gridTemplateColumns: '1fr 1fr' }}>
          <button
            className={`story-tab ${mode === 'draw' ? 'story-tab--active' : ''}`}
            onClick={() => setMode('draw')}
          >
            <Shuffle size={14} style={{ display: 'inline', marginRight: 6 }} />
            Rút thẻ bài học hôm nay
          </button>
          <button
            className={`story-tab ${mode === 'index' ? 'story-tab--active' : ''}`}
            onClick={() => setMode('index')}
          >
            <BookOpen size={14} style={{ display: 'inline', marginRight: 6 }} />
            Mục lục {artworks.length} bài học ({imprintedIds.length}/{artworks.length} đã khắc ghi)
          </button>
        </div>

        {mode === 'draw' ? (
          <div>
            <div className="deck-card">
              <span className="stage-tag">
                TUẦN {String(drawn.week).padStart(2, '0')} · {wingName(drawn.museumId)}
              </span>
              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.9rem',
                  margin: '0.6rem 0 0.25rem',
                  color: 'var(--text-primary)',
                }}
              >
                {drawn.titleVi}
              </h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--gold)' }}>
                {drawn.artist} · {drawn.year}
              </p>

              <p
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontSize: '1.3rem',
                  color: 'var(--paper-cream)',
                  margin: '1.25rem auto 1rem',
                  maxWidth: 560,
                  lineHeight: 1.45,
                }}
              >
                “{drawn.lessonTagline}”
              </p>

              <p
                style={{
                  fontSize: '0.88rem',
                  color: 'var(--text-secondary)',
                  maxWidth: 560,
                  margin: '0 auto 1.5rem',
                  lineHeight: 1.7,
                }}
              >
                {drawn.lesson}
              </p>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  gap: '0.8rem',
                  flexWrap: 'wrap',
                }}
              >
                <button
                  className="btn-primary"
                  onClick={() => {
                    onClose();
                    onSelectArtwork(drawn);
                  }}
                >
                  <Sparkles size={15} /> Bước vào phòng tranh này
                </button>
                <button className="btn-secondary" onClick={drawAnother}>
                  <Shuffle size={15} /> Rút một bức khác
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="lesson-index-list">
            {artworks.map((art) => {
              const imprinted = imprintedIds.includes(art.id);
              return (
                <button
                  key={art.id}
                  className="lesson-index-row"
                  onClick={() => {
                    onClose();
                    onSelectArtwork(art);
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.68rem',
                        color: 'var(--gold)',
                        marginBottom: '0.2rem',
                      }}
                    >
                      TUẦN {String(art.week).padStart(2, '0')} · {art.artist} ·{' '}
                      {wingName(art.museumId)}
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.15rem',
                        fontWeight: 600,
                        color: 'var(--text-primary)',
                      }}
                    >
                      {art.titleVi}
                    </div>
                    <div
                      style={{
                        fontSize: '0.82rem',
                        color: 'var(--text-secondary)',
                        marginTop: '0.2rem',
                      }}
                    >
                      {art.lessonTagline}
                    </div>
                  </div>
                  {imprinted && (
                    <span
                      className="nav-pill nav-pill--gold"
                      style={{ fontSize: '0.7rem', padding: '0.25rem 0.65rem' }}
                    >
                      Đã khắc ghi
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
