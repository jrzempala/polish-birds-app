import type { Bird } from '../types';
import { BirdTile } from './BirdTile';

interface BirdGridProps {
  birds: Bird[];
  isSpotted: (birdId: string) => boolean;
  onSelectBird: (bird: Bird) => void;
}

export function BirdGrid({ birds, isSpotted, onSelectBird }: BirdGridProps) {
  return (
    <div className="bird-grid">
      {birds.map((bird) => (
        <BirdTile
          key={bird.id}
          bird={bird}
          spotted={isSpotted(bird.id)}
          onClick={() => onSelectBird(bird)}
        />
      ))}
    </div>
  );
}
