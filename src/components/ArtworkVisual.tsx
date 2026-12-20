import React, { useEffect, useRef, useState } from 'react';
import { Artwork } from '../data/artworks';

interface ArtworkVisualProps {
  artwork: Artwork;
  interactive?: boolean;
}

/**
 * Renders verified Wikimedia Commons museum paintings (with graceful fallback)
 * OR bespoke museum-grade SVG/Canvas interactive plates for 20th/21st-century
 * Centre Pompidou works (Matisse, Malevich, Höch, Brâncuși, Mondrian, Kahlo,
 * O'Keeffe, Picasso, Miró, Pollock, Rothko, Yves Klein, Basquiat, Saint Phalle,
 * Louise Bourgeois, and interactive Pierre Soulages Outrenoir).
 */
export const ArtworkVisual: React.FC<ArtworkVisualProps> = ({
  artwork,
  interactive = false,
}) => {
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [lightPos, setLightPos] = useState({ x: 50, y: 40 });
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setImgError(false);
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setImgLoaded(true);
    } else {
      setImgLoaded(false);
    }
  }, [artwork.imageUrl]);

  const updateLightFromClient = (clientX: number, clientY: number, el: HTMLDivElement) => {
    if (!interactive) return;
    const rect = el.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    const y = ((clientY - rect.top) / rect.height) * 100;
    setLightPos({ x, y });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    updateLightFromClient(e.clientX, e.clientY, e.currentTarget);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length > 0) {
      updateLightFromClient(e.touches[0].clientX, e.touches[0].clientY, e.currentTarget);
    }
  };

  // 1. Pierre Soulages — Outrenoir (interactive light shimmer!)
  if (artwork.bespokeType === 'soulages') {
    return (
      <div
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          backgroundColor: '#0b0b0c',
          overflow: 'hidden',
          cursor: interactive ? 'crosshair' : 'inherit',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `
              repeating-linear-gradient(
                180deg,
                rgba(255,255,255,0.06) 0px,
                rgba(0,0,0,0.95) 3px,
                rgba(30,28,26,0.9) 7px,
                rgba(255,255,255,0.04) 11px,
                rgba(5,5,6,1) 14px
              ),
              repeating-linear-gradient(
                168deg,
                transparent 0px,
                rgba(255,244,224,0.05) 18px,
                transparent 36px
              )
            `,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(
              circle at ${lightPos.x}% ${lightPos.y}%,
              rgba(235, 212, 168, 0.36) 0%,
              rgba(165, 155, 145, 0.14) 26%,
              rgba(0, 0, 0, 0.45) 62%
            )`,
            mixBlendMode: 'screen',
            transition: interactive ? 'background 0.08s linear' : 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '36%',
            left: 0,
            right: 0,
            height: '24%',
            backgroundImage: `repeating-linear-gradient(
              90deg,
              rgba(255,255,255,0.05) 0px,
              rgba(0,0,0,0.85) 6px,
              rgba(220,200,170,0.08) 12px
            )`,
            opacity: 0.75,
            borderTop: '1px solid rgba(255,245,225,0.1)',
            borderBottom: '1px solid rgba(0,0,0,0.9)',
          }}
        />
        <span
          style={{
            position: 'absolute',
            bottom: 10,
            right: 12,
            fontFamily: 'var(--font-mono)',
            fontSize: '0.6rem',
            letterSpacing: '0.16em',
            color: 'rgba(226, 194, 139, 0.58)',
            textTransform: 'uppercase',
          }}
        >
          Outrenoir · {interactive ? 'Di chuột để soi sáng' : '2002'}
        </span>
      </div>
    );
  }

  // 2. Henri Matisse — La Tristesse du roi (Gouache Cut-outs)
  if (artwork.bespokeType === 'matisse') {
    return (
      <div style={{ width: '100%', height: '100%', background: '#f0e7d8' }}>
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%' }}>
          <rect width="400" height="300" fill="#f3ebd9" />
          <rect x="0" y="0" width="135" height="175" fill="#2e7d5b" />
          <rect x="135" y="0" width="145" height="150" fill="#d94b38" />
          <rect x="280" y="0" width="120" height="190" fill="#295ea8" />
          <rect x="0" y="175" width="160" height="125" fill="#e5c14b" />
          {/* Black King silhouette in center */}
          <path d="M150 280 C150 170, 175 110, 210 110 C245 110, 265 175, 265 280 Z" fill="#141312" />
          {/* Floating Matisse paper leaf petals */}
          <path d="M68 70 Q92 40 105 78 Q80 95 68 70 Z" fill="#e5c14b" />
          <path d="M40 120 Q65 92 78 130 Q52 145 40 120 Z" fill="#f3ebd9" />
          <path d="M312 85 Q342 52 356 96 Q326 112 312 85 Z" fill="#e5c14b" />
          <path d="M300 220 Q332 186 346 232 Q316 248 300 220 Z" fill="#d94b38" />
          <circle cx="212" cy="82" r="20" fill="#e5c14b" />
          {/* Musical notes / guitar motif */}
          <ellipse cx="215" cy="186" rx="22" ry="30" fill="#2e7d5b" transform="rotate(-18 215 186)" />
        </svg>
      </div>
    );
  }

  // 3. Kazimir Malevich — Croix noire
  if (artwork.bespokeType === 'malevich') {
    return (
      <div style={{ width: '100%', height: '100%', background: '#ece5d8' }}>
        <svg viewBox="0 0 300 300" style={{ width: '100%', height: '100%' }}>
          <rect width="300" height="300" fill="#ece5d8" />
          <rect x="108" y="24" width="84" height="252" fill="#141312" />
          <rect x="24" y="108" width="252" height="84" fill="#141312" />
        </svg>
      </div>
    );
  }

  // 4. Hannah Höch — Dada Photomontage
  if (artwork.bespokeType === 'hoch') {
    return (
      <div style={{ width: '100%', height: '100%', background: '#dfd4c0' }}>
        <svg viewBox="0 0 300 360" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%' }}>
          <rect width="300" height="360" fill="#dfd4c0" />
          <polygon points="0,0 185,0 135,360 0,360" fill="#3e6b5c" opacity="0.72" />
          <circle cx="195" cy="128" r="68" fill="#c96b4b" opacity="0.85" />
          <rect x="65" y="180" width="165" height="92" fill="#e0c78b" transform="rotate(-8 145 225)" />
          {/* Stylized Dada collage eye & geometric fragments */}
          <ellipse cx="150" cy="130" rx="52" ry="26" fill="#f5efe4" stroke="#181614" strokeWidth="4" />
          <circle cx="150" cy="130" r="15" fill="#181614" />
          <circle cx="155" cy="126" r="5" fill="#f5efe4" />
          <polygon points="82,250 142,195 190,268" fill="#1c1917" opacity="0.88" />
          <line x1="25" y1="305" x2="275" y2="285" stroke="#c96b4b" strokeWidth="6" />
        </svg>
      </div>
    );
  }

  // 5. Constantin Brâncuși — L'Oiseau dans l'espace
  if (artwork.bespokeType === 'brancusi') {
    return (
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          background:
            'radial-gradient(ellipse at 50% 25%, #2b241c 0%, #14110e 65%, #0a0908 100%)',
          display: 'grid',
          placeItems: 'center',
        }}
      >
        <svg viewBox="0 0 240 300" style={{ width: '78%', height: '88%' }}>
          <defs>
            <linearGradient id="bronzeSheen" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#594322" />
              <stop offset="32%" stopColor="#e8cc84" />
              <stop offset="52%" stopColor="#fff3d1" />
              <stop offset="72%" stopColor="#9c7940" />
              <stop offset="100%" stopColor="#3b2c15" />
            </linearGradient>
          </defs>
          <rect x="92" y="252" width="56" height="36" rx="2" fill="#2c2620" stroke="#5b4d3c" />
          <polygon points="104,252 136,252 126,232 114,232" fill="#433627" />
          <path
            d="M120 232 C111 190, 102 135, 114 58 C117 38, 121 20, 125 14 C129 22, 132 45, 131 74 C130 132, 129 185, 120 232 Z"
            fill="url(#bronzeSheen)"
          />
        </svg>
      </div>
    );
  }

  // 6. Piet Mondrian — De Stijl Composition
  if (artwork.bespokeType === 'mondrian') {
    return (
      <div style={{ width: '100%', height: '100%', background: '#f5f1e6' }}>
        <svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%' }}>
          <rect width="300" height="300" fill="#f5f1e6" />
          <rect x="115" y="0" width="185" height="165" fill="#d93829" />
          <rect x="0" y="205" width="115" height="95" fill="#25539e" />
          <rect x="245" y="245" width="55" height="55" fill="#e8c43c" />
          <line x1="115" y1="0" x2="115" y2="300" stroke="#111" strokeWidth="10" />
          <line x1="245" y1="165" x2="245" y2="300" stroke="#111" strokeWidth="10" />
          <line x1="0" y1="165" x2="300" y2="165" stroke="#111" strokeWidth="10" />
          <line x1="0" y1="205" x2="115" y2="205" stroke="#111" strokeWidth="10" />
          <line x1="245" y1="245" x2="300" y2="245" stroke="#111" strokeWidth="10" />
        </svg>
      </div>
    );
  }

  // 7. Frida Kahlo — The Frame
  if (artwork.bespokeType === 'kahlo') {
    return (
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          background: 'linear-gradient(135deg, #1b4d54 0%, #12333b 100%)',
          display: 'grid',
          placeItems: 'center',
          padding: '10%',
        }}
      >
        <svg viewBox="0 0 260 320" style={{ width: '100%', height: '100%' }}>
          <rect x="10" y="10" width="240" height="300" rx="6" fill="#1f6368" stroke="#e5b44b" strokeWidth="6" />
          {[
            [36, 36, '#d9483b'],
            [224, 36, '#e5b44b'],
            [36, 284, '#e5b44b'],
            [224, 284, '#d9483b'],
            [130, 28, '#e87a5d'],
            [130, 292, '#d9483b'],
          ].map(([cx, cy, color], idx) => (
            <g key={idx}>
              <circle cx={cx as number} cy={cy as number} r="15" fill={color as string} opacity="0.9" />
              <circle cx={cx as number} cy={cy as number} r="5" fill="#f7e3a1" />
            </g>
          ))}
          <rect x="48" y="54" width="164" height="212" rx="4" fill="#2c7580" stroke="#f0d590" strokeWidth="2.5" />
          <circle cx="130" cy="136" r="34" fill="#d9a57c" />
          <path d="M96 132 C96 96, 164 96, 164 132 C156 106, 104 106, 96 132 Z" fill="#171413" />
          <circle cx="108" cy="100" r="10" fill="#d93b3b" />
          <circle cx="130" cy="94" r="11" fill="#e5b44b" />
          <circle cx="152" cy="100" r="10" fill="#d93b3b" />
          <path d="M108 130 Q120 124 130 130 Q140 124 152 130" stroke="#1a1412" strokeWidth="3.2" fill="none" />
          <circle cx="118" cy="138" r="2.6" fill="#1a1412" />
          <circle cx="142" cy="138" r="2.6" fill="#1a1412" />
          <path d="M122 154 Q130 158 138 154" stroke="#a62b2b" strokeWidth="2.5" fill="none" />
          <path d="M74 266 C80 202, 180 202, 186 266 Z" fill="#b82e2e" />
          <path d="M96 266 C100 220, 160 220, 164 266 Z" fill="#e5b44b" opacity="0.85" />
        </svg>
      </div>
    );
  }

  // 8. Georgia O'Keeffe — Red, Yellow and Black Streak
  if (artwork.bespokeType === 'okeeffe') {
    return (
      <div style={{ width: '100%', height: '100%', background: '#c93b2b' }}>
        <svg viewBox="0 0 300 360" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%' }}>
          <defs>
            <linearGradient id="okeeffeBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#d94a2b" />
              <stop offset="55%" stopColor="#e5b84b" />
              <stop offset="100%" stopColor="#9c241b" />
            </linearGradient>
          </defs>
          <rect width="300" height="360" fill="url(#okeeffeBg)" />
          <path d="M125 0 C85 115, 195 215, 115 360 L165 360 C235 215, 130 115, 175 0 Z" fill="#171413" opacity="0.92" />
          <path d="M40 0 C110 140, 20 240, 95 360" stroke="#f5d97e" strokeWidth="22" fill="none" opacity="0.55" />
        </svg>
      </div>
    );
  }

  // 9. Pablo Picasso — La Muse
  if (artwork.bespokeType === 'picasso') {
    return (
      <div style={{ width: '100%', height: '100%', background: '#264653' }}>
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%' }}>
          <rect width="400" height="300" fill="#2a5768" />
          <rect x="0" y="175" width="400" height="125" fill="#c94b5a" opacity="0.85" />
          <polygon points="220,25 370,60 350,245 205,215" fill="#e0b44b" opacity="0.9" />
          {/* Cubist multi-perspective muse face */}
          <circle cx="135" cy="128" r="56" fill="#f0d5b8" stroke="#181614" strokeWidth="4" />
          <path d="M135 72 C175 72, 192 105, 185 155 C160 180, 128 182, 135 72 Z" fill="#7fb5b5" opacity="0.85" />
          <circle cx="116" cy="122" r="7" fill="#181614" />
          <circle cx="154" cy="116" r="8" fill="#181614" />
          <path d="M135 95 L125 140 L145 140" stroke="#181614" strokeWidth="3.5" fill="none" />
          <path d="M118 158 Q138 168 156 156" stroke="#c94b5a" strokeWidth="4" fill="none" />
          <path d="M245 140 Q290 80 328 150 Q285 200 245 140 Z" fill="#2a5768" stroke="#181614" strokeWidth="3.5" />
        </svg>
      </div>
    );
  }

  // 10. Joan Miró — Bleu II
  if (artwork.bespokeType === 'miro') {
    return (
      <div style={{ width: '100%', height: '100%', background: '#1652ba' }}>
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%' }}>
          <defs>
            <radialGradient id="miroBlue" cx="45%" cy="45%" r="65%">
              <stop offset="0%" stopColor="#266de0" />
              <stop offset="100%" stopColor="#124196" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="url(#miroBlue)" />
          <line x1="312" y1="24" x2="312" y2="276" stroke="#d93b2b" strokeWidth="12" strokeLinecap="round" />
          {[
            [72, 196, 13],
            [114, 178, 10],
            [154, 168, 14],
            [196, 154, 9],
            [236, 142, 12],
            [274, 126, 8],
          ].map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill="#111112" />
          ))}
        </svg>
      </div>
    );
  }

  // 11. Jackson Pollock — Action Painting
  if (artwork.bespokeType === 'pollock') {
    return (
      <div style={{ position: 'relative', width: '100%', height: '100%', background: '#171514', overflow: 'hidden' }}>
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%' }}>
          <rect width="400" height="300" fill="#1b1816" />
          <path d="M-10 40 C80 120, 140 10, 230 140 C290 230, 340 60, 410 190" stroke="#e0b84c" strokeWidth="4.5" fill="none" opacity="0.82" />
          <path d="M10 260 C90 140, 190 250, 270 90 C320 20, 360 210, 410 120" stroke="#d94b38" strokeWidth="3.8" fill="none" opacity="0.85" />
          <path d="M-20 150 C60 70, 120 240, 210 110 C280 20, 310 260, 420 90" stroke="#f0ece4" strokeWidth="2.6" fill="none" opacity="0.8" />
          <path d="M20 20 C140 210, 220 30, 300 220 C350 280, 370 110, 400 40" stroke="#cfd4dc" strokeWidth="5.5" fill="none" opacity="0.72" />
          <path d="M0 200 C110 190, 150 60, 250 180 C310 250, 350 140, 410 250" stroke="#090808" strokeWidth="6" fill="none" opacity="0.9" />
          <path d="M40 290 C120 60, 200 280, 290 50 C340 130, 380 40, 405 160" stroke="#dce1e8" strokeWidth="2" fill="none" opacity="0.85" />
          {[
            [62, 84, 5, '#e0b84c'],
            [148, 178, 7, '#cfd4dc'],
            [212, 92, 6, '#d94b38'],
            [295, 165, 8, '#f0ece4'],
            [338, 88, 5, '#e0b84c'],
            [110, 232, 6, '#d94b38'],
          ].map(([cx, cy, r, fill], i) => (
            <circle key={i} cx={cx as number} cy={cy as number} r={r as number} fill={fill as string} opacity="0.85" />
          ))}
        </svg>
      </div>
    );
  }

  // 12. Mark Rothko — Color Field No. 14
  if (artwork.bespokeType === 'rothko') {
    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#162f5c',
          padding: '8% 9%',
          display: 'flex',
          flexDirection: 'column',
          gap: '6%',
        }}
      >
        <div
          style={{
            flex: 1.15,
            background: '#e8e3d5',
            borderRadius: 6,
            filter: 'blur(4px)',
            opacity: 0.92,
          }}
        />
        <div
          style={{
            flex: 0.7,
            background: '#2b7a68',
            borderRadius: 6,
            filter: 'blur(5px)',
            opacity: 0.92,
          }}
        />
        <div
          style={{
            flex: 1.25,
            background: '#144c44',
            borderRadius: 6,
            filter: 'blur(5px)',
            opacity: 0.95,
          }}
        />
      </div>
    );
  }

  // 13. Yves Klein — IKB 3 Monochrome
  if (artwork.bespokeType === 'klein') {
    return (
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          background: 'radial-gradient(circle at 42% 35%, #0a49e0 0%, #002fa7 55%, #001f75 100%)',
          boxShadow: 'inset 0 0 60px rgba(0, 12, 60, 0.5)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: 0.16,
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.6) 0.7px, transparent 0.7px)',
            backgroundSize: '9px 9px',
          }}
        />
        <span
          style={{
            position: 'absolute',
            bottom: 10,
            right: 12,
            fontFamily: 'var(--font-mono)',
            fontSize: '0.6rem',
            letterSpacing: '0.18em',
            color: 'rgba(255,255,255,0.45)',
          }}
        >
          IKB 3 · 1960
        </span>
      </div>
    );
  }

  // 14. Jean-Michel Basquiat — Sans titre
  if (artwork.bespokeType === 'basquiat') {
    return (
      <div style={{ position: 'relative', width: '100%', height: '100%', background: '#191716', overflow: 'hidden' }}>
        <svg viewBox="0 0 320 320" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%' }}>
          <rect width="320" height="320" fill="#1d1b1a" />
          <rect x="24" y="34" width="120" height="90" fill="#2c6ba0" opacity="0.45" />
          <rect x="170" y="150" width="122" height="120" fill="#d94734" opacity="0.42" />
          <path
            d="M108 106 L118 62 L148 92 L160 52 L172 92 L202 62 L212 106 Z"
            fill="none"
            stroke="#e2b83b"
            strokeWidth="6"
          />
          <line x1="104" y1="116" x2="216" y2="116" stroke="#e2b83b" strokeWidth="5" />
          <circle cx="160" cy="178" r="42" fill="none" stroke="#f2ece2" strokeWidth="4" />
          <line x1="142" y1="168" x2="152" y2="168" stroke="#f2ece2" strokeWidth="4" />
          <line x1="168" y1="168" x2="178" y2="168" stroke="#f2ece2" strokeWidth="4" />
          <rect x="140" y="190" width="40" height="14" fill="none" stroke="#f2ece2" strokeWidth="3" />
          <text x="40" y="256" fill="#f2ece2" fontFamily="monospace" fontSize="18" fontWeight="700" letterSpacing="3">
            VOIR · TRUTH
          </text>
          <line x1="34" y1="250" x2="188" y2="250" stroke="#d94734" strokeWidth="3.5" />
        </svg>
      </div>
    );
  }

  // 15. Niki de Saint Phalle — Nana / La Mariée
  if (artwork.bespokeType === 'saintphalle') {
    return (
      <div style={{ width: '100%', height: '100%', background: '#1e2030' }}>
        <svg viewBox="0 0 280 340" style={{ width: '100%', height: '100%' }}>
          <rect width="280" height="340" fill="#212438" />
          <circle cx="140" cy="76" r="24" fill="#e5c14b" />
          {/* Joyful dancing Nana silhouette */}
          <path
            d="M140 100 C95 104, 64 148, 86 205 C100 242, 110 278, 108 312 L134 312 L140 248 L146 312 L172 312 C170 278, 180 242, 194 205 C216 148, 185 104, 140 100 Z"
            fill="#e85d75"
          />
          <path d="M90 132 C58 104, 38 118, 46 144" stroke="#3e92cc" strokeWidth="18" strokeLinecap="round" fill="none" />
          <path d="M190 132 C222 104, 242 118, 234 144" stroke="#3e92cc" strokeWidth="18" strokeLinecap="round" fill="none" />
          <circle cx="122" cy="170" r="16" fill="#e5c14b" />
          <circle cx="160" cy="196" r="14" fill="#3e92cc" />
          <circle cx="144" cy="136" r="12" fill="#f7f1e3" />
        </svg>
      </div>
    );
  }

  // 16. Louise Bourgeois — Precious Liquids
  if (artwork.bespokeType === 'bourgeois') {
    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: 'radial-gradient(circle at 50% 42%, #2c241e 0%, #120f0d 80%)',
        }}
      >
        <svg viewBox="0 0 300 300" style={{ width: '100%', height: '100%' }}>
          {/* Cedar water-tower interior slats */}
          {[30, 65, 100, 135, 170, 205, 240, 270].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="300" stroke="#3d3025" strokeWidth="2" opacity="0.45" />
          ))}
          {/* Hanging translucent glass tear spheres */}
          {[
            [95, 128, 20],
            [150, 148, 28],
            [206, 122, 18],
            [122, 196, 15],
            [184, 192, 17],
          ].map(([cx, cy, r], i) => (
            <g key={i}>
              <line x1={cx} y1="0" x2={cx} y2={(cy as number) - (r as number)} stroke="#8c7a66" strokeWidth="1.5" />
              <circle
                cx={cx}
                cy={cy}
                r={r}
                fill="rgba(182, 208, 224, 0.22)"
                stroke="rgba(224, 238, 248, 0.65)"
                strokeWidth="1.8"
              />
              <circle cx={(cx as number) - 5} cy={(cy as number) - 6} r={(r as number) * 0.26} fill="rgba(255,255,255,0.45)" />
            </g>
          ))}
        </svg>
      </div>
    );
  }

  // Verified Wikimedia Commons painting with graceful palette fallback
  const showFallback = !artwork.imageUrl || imgError;

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        background: `linear-gradient(135deg, ${artwork.palette[0]}33, ${artwork.palette[1]}55, ${artwork.palette[2]})`,
        overflow: 'hidden',
      }}
    >
      {!showFallback && (
        <img
          ref={imgRef}
          src={artwork.imageUrl}
          alt={`${artwork.titleVi} — ${artwork.artist}`}
          loading={interactive ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onLoad={() => setImgLoaded(true)}
          onError={() => setImgError(true)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 25%',
            display: 'block',
            opacity: imgLoaded ? 1 : 0,
            transition: 'opacity 0.45s ease',
          }}
        />
      )}

      {(showFallback || !imgLoaded) && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.25rem',
            textAlign: 'center',
            background: `radial-gradient(circle at 35% 30%, ${artwork.palette[0]}66, ${artwork.palette[2]} 82%)`,
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.25rem',
              fontStyle: 'italic',
              color: 'var(--paper-cream)',
            }}
          >
            {artwork.titleOriginal}
          </span>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.66rem',
              color: 'var(--gold-bright)',
              marginTop: '0.4rem',
              letterSpacing: '0.1em',
            }}
          >
            {artwork.artist} · {artwork.year}
          </span>
        </div>
      )}
    </div>
  );
};
