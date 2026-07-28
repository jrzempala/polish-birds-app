import type { Bird, Sighting } from '../types';
import { useLanguage } from '../hooks/useLanguage';
import { getBirdName } from '../utils/birdName';
import { BirdImage } from './BirdTile';

interface HistoryRowProps {
  sighting: Sighting;
  bird: Bird;
}

export function HistoryRow({ sighting, bird }: HistoryRowProps) {
  const { language } = useLanguage();

  return (
    <article className="history-row">
      <BirdImage bird={bird} className="history-row__image" />
      <div className="history-row__content">
        <h3 className="history-row__name">{getBirdName(bird, language)}</h3>
        <p className="history-row__meta">
          <span>
            <strong>Date:</strong> {sighting.date}
          </span>
          <span>
            <strong>Place:</strong> {sighting.place}
          </span>
        </p>
      </div>
    </article>
  );
}
