import React, { useEffect, useRef, useState } from 'react';
import { Artwork } from '../data/artworks';

interface ArtworkVisualProps {
  artwork: Artwork;
  interactive?: boolean;
}

/**
 * Renders the authentic museum photograph for each of the 52 artworks.
 * Zero generated or simulated illustrations.
 */
export const ArtworkVisual: React.FC<ArtworkVisualProps> = ({
  artwork,
  interactive = false,
}) => {
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setImgError(false);
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setImgLoaded(true);
    } else {
      setImgLoaded(false);
    }
  }, [artwork.imageUrl]);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        background: '#110f0e',
        overflow: 'hidden',
      }}
    >
      {!imgError && (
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
            objectFit: interactive ? 'contain' : 'cover',
            objectPosition: 'center 25%',
            display: 'block',
            opacity: imgLoaded ? 1 : 0,
            transition: 'opacity 0.4s ease',
          }}
        />
      )}

      {(!imgLoaded || imgError) && (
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
            background: '#141210',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.15rem',
              fontStyle: 'italic',
              color: 'var(--text-secondary)',
            }}
          >
            {imgError ? artwork.titleOriginal : 'Đang tải tác phẩm...'}
          </span>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.65rem',
              color: 'var(--text-muted)',
              marginTop: '0.35rem',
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
