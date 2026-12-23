import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  BookmarkCheck,
  BookOpen,
  Compass,
  Eye,
  Search,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  ARTWORKS,
  Artwork,
  BOOK_FACTS,
  MUSEUM_WINGS,
  MuseumId,
} from './data/artworks';
import { ARTWORK_CONTEXTS } from './data/context';
import { ArtworkVisual } from './components/ArtworkVisual';
import { ExhibitionRoom } from './components/ExhibitionRoom';
import { MemoryDeckModal } from './components/MemoryDeckModal';
import { ambientPiano } from './utils/ambientPiano';

const STORAGE_IMPRINTS = 'mona_museum_imprints_v1';
const STORAGE_NOTES = 'mona_museum_notes_v1';

export function App() {
  const [selectedWing, setSelectedWing] = useState<'all' | MuseumId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeArtworkId, setActiveArtworkId] = useState<string | null>(null);
  const [showDeck, setShowDeck] = useState(false);
  const [musicOn, setMusicOn] = useState(false);

  useEffect(() => {
    return () => {
      ambientPiano.stop();
    };
  }, []);

  const toggleMusic = () => {
    if (musicOn) {
      ambientPiano.stop();
      setMusicOn(false);
    } else {
      ambientPiano.start();
      setMusicOn(true);
    }
  };

  const [imprintedIds, setImprintedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_IMPRINTS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [notes, setNotes] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_NOTES);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_IMPRINTS, JSON.stringify(imprintedIds));
    } catch {
      // ignore storage errors
    }
  }, [imprintedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_NOTES, JSON.stringify(notes));
    } catch {
      // ignore storage errors
    }
  }, [notes]);

  const filteredArtworks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ARTWORKS.filter((art) => {
      const matchesWing = selectedWing === 'all' || art.museumId === selectedWing;
      if (!matchesWing) return false;
      if (!q) return true;
      const ctx = ARTWORK_CONTEXTS[art.id];
      return (
        art.titleVi.toLowerCase().includes(q) ||
        art.titleOriginal.toLowerCase().includes(q) ||
        art.artist.toLowerCase().includes(q) ||
        art.lessonTagline.toLowerCase().includes(q) ||
        art.lesson.toLowerCase().includes(q) ||
        (ctx?.era.toLowerCase().includes(q) ?? false) ||
        (ctx?.artistBio.toLowerCase().includes(q) ?? false)
      );
    });
  }, [selectedWing, searchQuery]);

  const activeArtwork: Artwork | null = useMemo(
    () => ARTWORKS.find((a) => a.id === activeArtworkId) ?? null,
    [activeArtworkId]
  );

  const activeWingMeta = useMemo(
    () => MUSEUM_WINGS.find((w) => w.id === selectedWing) ?? null,
    [selectedWing]
  );

  const toggleImprint = (id: string) => {
    setImprintedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const updateNote = (id: string, value: string) => {
    setNotes((prev) => ({ ...prev, [id]: value }));
  };

  const navigateArtwork = (direction: -1 | 1) => {
    if (!activeArtwork) return;
    const pool = filteredArtworks.length > 0 ? filteredArtworks : ARTWORKS;
    const idx = pool.findIndex((a) => a.id === activeArtwork.id);
    const nextIdx = (idx + direction + pool.length) % pool.length;
    setActiveArtworkId(pool[nextIdx].id);
  };

  const scrollToGallery = () => {
    document.getElementById('gallery-halls')?.scrollIntoView({ behavior: 'smooth' });
  };

  const getWingLabel = (museumId: MuseumId) => {
    if (museumId === 'louvre') return 'Le Louvre';
    if (museumId === 'orsay') return "Musée d'Orsay";
    return 'Centre Pompidou';
  };

  return (
    <div>
      {/* TOP MUSEUM NAVIGATION */}
      <header className="museum-nav">
        <div className="museum-nav-inner">
          <button
            className="nav-brand"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="nav-brand-eye">
              <Eye size={17} />
            </div>
            <div>
              <div className="nav-brand-title">Đôi Mắt Của Mona</div>
              <div className="nav-brand-sub">Les Yeux de Mona · Bảo Tàng Ký Ức</div>
            </div>
          </button>

          <div className="nav-actions">
            <button
              className={`nav-pill ${musicOn ? 'nav-pill--gold' : ''}`}
              onClick={toggleMusic}
              title="Bật hoặc tắt nhạc dương cầm êm dịu phong cách bảo tàng Paris"
            >
              {musicOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
              <span>{musicOn ? 'Đang phát dương cầm' : 'Nhạc phòng tranh'}</span>
            </button>
            <button
              className="nav-pill"
              onClick={() => setShowDeck(true)}
              title="Ôn nhanh 52 bài học hoặc rút một thẻ ngẫu nhiên"
            >
              <BookOpen size={14} />
              <span>Sổ tay & Rút thẻ</span>
            </button>
            <button
              className="nav-pill nav-pill--gold"
              onClick={() => setShowDeck(true)}
            >
              <BookmarkCheck size={14} />
              <span>
                Đã khắc ghi: {imprintedIds.length}/{ARTWORKS.length}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* PROLOGUE HERO */}
      <section className="hero">
        <div className="hero-spotlight" />
        <div className="hero-inner">
          <div className="hero-eyebrow">
            <Sparkles size={13} />
            <span>Triển lãm ký ức · Lấy cảm hứng từ Thomas Schlesser</span>
          </div>

          <h1 className="hero-title">
            Khắc trọn <em>vẻ đẹp thế gian</em>
            <br />
            trước khi bóng tối buông xuống
          </h1>

          <p className="hero-lead">{BOOK_FACTS.premise}</p>

          <div className="hero-cta-row">
            <button className="btn-primary" onClick={scrollToGallery}>
              <Compass size={16} />
              Bước vào hành lang tranh
              <ArrowDown size={15} />
            </button>
            <button className="btn-secondary" onClick={() => setShowDeck(true)}>
              <Sparkles size={15} />
              Rút một bài học hôm nay
            </button>
          </div>

          {/* 3 Story Beats */}
          <div className="story-beats">
            <div className="story-beat-card">
              <span className="beat-num">01 · CƠN BÓNG TỐI 63 PHÚT</span>
              <h3 className="beat-title">Biến cố của Mona 10 tuổi</h3>
              <p className="beat-desc">
                Một cơn thiếu máu cục bộ khiến cô bé đột ngột mất thị lực trong 63
                phút. Không ai chắc ánh sáng sẽ ở lại bao lâu — và nỗi sợ hãi bắt
                đầu len lỏi.
              </p>
            </div>
            <div className="story-beat-card">
              <span className="beat-num">02 · GIAO ƯỚC CHIỀU THỨ TƯ</span>
              <h3 className="beat-title">52 tuần, 3 bảo tàng Paris</h3>
              <p className="beat-desc">
                Ông ngoại Henry (Dadé) bí mật dẫn cháu qua Louvre, Orsay và
                Pompidou. Mỗi tuần chỉ ngắm duy nhất <em>một</em> tác phẩm để thật
                sự thấy chứ không chỉ lướt qua.
              </p>
            </div>
            <div className="story-beat-card">
              <span className="beat-num">03 · LIỆU PHÁP TÂM HỒN</span>
              <h3 className="beat-title">Nhắm mắt vẫn thấy ánh sáng</h3>
              <p className="beat-desc">
                Mỗi bức họa là một bài học sống: biết đón nhận, biết mỉm cười, dám
                đối diện nỗi sợ, và cuối cùng nhận ra ánh sáng vẫn phản chiếu ngay
                trong sắc đen.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY HALLS */}
      <main id="gallery-halls" className="gallery-section">
        <div className="wing-tabs">
          <div className="wing-tab-list" role="tablist">
            <button
              className={`wing-tab ${selectedWing === 'all' ? 'wing-tab--active' : ''}`}
              onClick={() => setSelectedWing('all')}
            >
              Tất cả hành trình ({ARTWORKS.length})
            </button>
            {MUSEUM_WINGS.map((wing) => {
              const count = ARTWORKS.filter((a) => a.museumId === wing.id).length;
              const active = selectedWing === wing.id;
              return (
                <button
                  key={wing.id}
                  className={`wing-tab ${active ? 'wing-tab--active' : ''}`}
                  onClick={() => setSelectedWing(wing.id)}
                >
                  <span
                    className="wing-dot"
                    style={{
                      background: active ? '#14110d' : wing.accentColor,
                    }}
                  />
                  {wing.name} ({count})
                </button>
              );
            })}
          </div>

          <div className="gallery-search-wrap">
            <Search size={14} className="gallery-search-icon" />
            <input
              type="text"
              className="gallery-search"
              placeholder="Tìm họa sĩ, bức tranh, bài học..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Wing Curatorial Introduction */}
        {activeWingMeta ? (
          <div className="wing-banner">
            <div
              className="wing-banner-accent"
              style={{ background: activeWingMeta.accentColor }}
            />
            <div>
              <div
                className="wing-banner-meta"
                style={{ color: activeWingMeta.accentColor }}
              >
                {activeWingMeta.weeksRange} · {activeWingMeta.era}
              </div>
              <h2 className="wing-banner-title">{activeWingMeta.name}</h2>
              <div className="wing-banner-french">{activeWingMeta.frenchName}</div>
            </div>
            <p className="wing-banner-note">{activeWingMeta.curatorNote}</p>
          </div>
        ) : (
          <div className="wing-banner">
            <div
              className="wing-banner-accent"
              style={{
                background:
                  'linear-gradient(180deg, #C8A26A 0%, #7B9BB8 50%, #D96B52 100%)',
              }}
            />
            <div>
              <div className="wing-banner-meta" style={{ color: 'var(--gold)' }}>
                TUẦN 01 – 52 · TRỌN BỘ 52 KIỆT TÁC
              </div>
              <h2 className="wing-banner-title">Hành Trình Ba Bảo Tàng Paris</h2>
              <div className="wing-banner-french">
                Le Louvre (19) → Musée d'Orsay (16) → Centre Pompidou (17)
              </div>
            </div>
            <p className="wing-banner-note">
              Nhấp vào bất kỳ bức tranh nào để bước vào{' '}
              <strong style={{ color: 'var(--gold-bright)', fontWeight: 500 }}>
                Phòng Chiêm Nghiệm
              </strong>
              : khám phá điểm nhìn ẩn, đọc câu chuyện chiều thứ Tư của Mona và Dadé,
              và thử nghi thức{' '}
              <strong style={{ color: 'var(--gold-bright)', fontWeight: 500 }}>
                “Nhắm mắt ghi nhớ”
              </strong>
              .
            </p>
          </div>
        )}

        {/* 52-WEEK INTERACTIVE JOURNEY TIMELINE */}
        <div className="timeline-strip">
          <div className="timeline-header">
            <span className="timeline-label">
              Bản đồ 52 chiều thứ Tư · Nhấp vào bất kỳ tuần nào để bước thẳng vào phòng tranh
            </span>
            <div className="timeline-legend">
              <span>
                <i className="wing-dot" style={{ background: '#C8A26A' }} /> Louvre (01–19)
              </span>
              <span>
                <i className="wing-dot" style={{ background: '#7B9BB8' }} /> Orsay (20–35)
              </span>
              <span>
                <i className="wing-dot" style={{ background: '#D96B52' }} /> Pompidou (36–52)
              </span>
            </div>
          </div>
          <div className="timeline-cells">
            {ARTWORKS.map((art) => {
              const imprinted = imprintedIds.includes(art.id);
              const wingTint =
                art.museumId === 'louvre'
                  ? 'rgba(200, 162, 106, 0.14)'
                  : art.museumId === 'orsay'
                    ? 'rgba(123, 155, 184, 0.16)'
                    : 'rgba(217, 107, 82, 0.16)';
              return (
                <button
                  key={art.id}
                  className={`timeline-cell ${imprinted ? 'timeline-cell--imprinted' : ''}`}
                  style={{ background: imprinted ? undefined : wingTint }}
                  onClick={() => setActiveArtworkId(art.id)}
                  title={`Tuần ${String(art.week).padStart(2, '0')}: ${art.titleVi} — ${art.artist}`}
                >
                  {String(art.week).padStart(2, '0')}
                </button>
              );
            })}
          </div>
        </div>

        {/* GALLERY WALL GRID */}
        {filteredArtworks.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '4rem 1rem',
              color: 'var(--text-muted)',
            }}
          >
            Không tìm thấy bức tranh nào khớp với “{searchQuery}”. Hãy thử từ khóa
            khác như <em>Mona Lisa</em>, <em>Van Gogh</em>, hoặc <em>ánh sáng</em>.
          </div>
        ) : (
          <div className="gallery-grid">
            {filteredArtworks.map((artwork) => {
              const imprinted = imprintedIds.includes(artwork.id);
              return (
                <button
                  key={artwork.id}
                  className="artwork-card"
                  onClick={() => setActiveArtworkId(artwork.id)}
                >
                  <div className="artwork-card-stage">
                    <span className="artwork-week-badge">
                      Tuần {String(artwork.week).padStart(2, '0')}
                    </span>
                    {imprinted && (
                      <span
                        className="artwork-imprinted-badge"
                        title="Đã khắc ghi vào ký ức"
                      >
                        <BookmarkCheck size={14} />
                      </span>
                    )}
                    <div className="museum-frame">
                      <div className="museum-mat">
                        <ArtworkVisual artwork={artwork} />
                      </div>
                    </div>
                  </div>

                  <div className="artwork-plaque">
                    <div className="plaque-meta">
                      <span>{getWingLabel(artwork.museumId)}</span>
                      <span>{artwork.year}</span>
                    </div>
                    <h3 className="plaque-title">{artwork.titleVi}</h3>
                    <div className="plaque-artist">{artwork.artist}</div>
                    {ARTWORK_CONTEXTS[artwork.id] && (
                      <div className="plaque-era">
                        {ARTWORK_CONTEXTS[artwork.id].era}
                      </div>
                    )}
                    <p className="plaque-lesson">“{artwork.lessonTagline}”</p>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </main>

      {/* EPILOGUE FOOTER */}
      <footer className="museum-footer">
        <p className="footer-quote">{BOOK_FACTS.coreMessage}</p>
        <p className="footer-credit">
          Đôi Mắt Của Mona (Les Yeux de Mona) · Thomas Schlesser · Bảo Tàng Ký Ức Cá
          Nhân
        </p>
      </footer>

      {/* IMMERSIVE EXHIBITION VIEWING ROOM */}
      {activeArtwork && (
        <ExhibitionRoom
          artwork={activeArtwork}
          onClose={() => setActiveArtworkId(null)}
          onPrev={() => navigateArtwork(-1)}
          onNext={() => navigateArtwork(1)}
          isImprinted={imprintedIds.includes(activeArtwork.id)}
          onToggleImprint={toggleImprint}
          note={notes[activeArtwork.id] ?? ''}
          onUpdateNote={updateNote}
        />
      )}

      {/* MEMORY DECK & QUICK LESSON INDEX */}
      {showDeck && (
        <MemoryDeckModal
          artworks={ARTWORKS}
          imprintedIds={imprintedIds}
          onClose={() => setShowDeck(false)}
          onSelectArtwork={(art) => setActiveArtworkId(art.id)}
        />
      )}
    </div>
  );
}

export default App;
