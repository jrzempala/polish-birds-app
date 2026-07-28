import { useCallback, useEffect, useState } from 'react';
import type { Sighting } from '../types';
import { SIGHTINGS_STORAGE_KEY } from '../constants';

function readStoredSightings(): Sighting[] {
  try {
    const raw = localStorage.getItem(SIGHTINGS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Sighting[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeStoredSightings(sightings: Sighting[]) {
  try {
    localStorage.setItem(SIGHTINGS_STORAGE_KEY, JSON.stringify(sightings));
  } catch {
    // Ignore storage failures.
  }
}

export function useSightings() {
  const [sightings, setSightings] = useState<Sighting[]>(readStoredSightings);

  useEffect(() => {
    writeStoredSightings(sightings);
  }, [sightings]);

  const addSighting = useCallback((birdId: string, date: string, place: string) => {
    const sighting: Sighting = {
      id: crypto.randomUUID(),
      birdId,
      date,
      place: place.trim(),
    };
    setSightings((current) => [sighting, ...current]);
  }, []);

  const isSpotted = useCallback(
    (birdId: string) => sightings.some((sighting) => sighting.birdId === birdId),
    [sightings],
  );

  const getAllSightings = useCallback(() => sightings, [sightings]);

  const getSightingsForBird = useCallback(
    (birdId: string) => sightings.filter((sighting) => sighting.birdId === birdId),
    [sightings],
  );

  return {
    sightings,
    addSighting,
    isSpotted,
    getAllSightings,
    getSightingsForBird,
  };
}

export type SightingsContextValue = ReturnType<typeof useSightings>;
