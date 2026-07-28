import { useMemo } from 'react';
import type { Bird, Sighting } from '../types';
import { HistoryRow } from './HistoryRow';

interface HistoryListProps {
  sightings: Sighting[];
  birdsById: Map<string, Bird>;
}

export function HistoryList({ sightings, birdsById }: HistoryListProps) {
  const rows = useMemo(
    () =>
      sightings
        .map((sighting) => {
          const bird = birdsById.get(sighting.birdId);
          return bird ? { sighting, bird } : null;
        })
        .filter((row): row is { sighting: Sighting; bird: Bird } => row !== null),
    [birdsById, sightings],
  );

  if (rows.length === 0) {
    return (
      <div className="history-empty">
        <p>No sightings yet. Browse the Birds tab and log your first sighting.</p>
      </div>
    );
  }

  return (
    <div className="history-list">
      {rows.map(({ sighting, bird }) => (
        <HistoryRow key={sighting.id} sighting={sighting} bird={bird} />
      ))}
    </div>
  );
}
