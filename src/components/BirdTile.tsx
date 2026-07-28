import { useState } from 'react';
import type { Bird } from '../types';
import { useLanguage } from '../hooks/useLanguage';
import { getBirdName } from '../utils/birdName';

interface BirdImageProps {
  bird: Bird;
  className?: string;
}

export function BirdImage({ bird, className }: BirdImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`bird-image bird-image--fallback ${className ?? ''}`} aria-hidden="true">
        <svg viewBox="0 0 64 64" role="img" aria-label="Bird placeholder">
          <path
            d="M8 36c8-10 18-14 28-14 6 0 12 2 18 6-4 8-12 14-22 16-8 2-16 0-24-8z"
            fill="currentColor"
            opacity="0.35"
          />
          <circle cx="44" cy="22" r="4" fill="currentColor" />
        </svg>
      </div>
    );
  }

  return (
    <img
      src={bird.imageUrl}
      alt=""
      className={`bird-image ${className ?? ''}`}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

interface BirdTileProps {
  bird: Bird;
  spotted: boolean;
  onClick: () => void;
}

export function BirdTile({ bird, spotted, onClick }: BirdTileProps) {
  const { language } = useLanguage();

  return (
    <button
      type="button"
      className={`bird-tile ${spotted ? 'bird-tile--spotted' : 'bird-tile--unspotted'}`}
      onClick={onClick}
    >
      <BirdImage bird={bird} className="bird-tile__image" />
      <span className="bird-tile__name">{getBirdName(bird, language)}</span>
    </button>
  );
}
