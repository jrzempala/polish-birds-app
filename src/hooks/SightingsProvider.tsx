import { createContext, useContext, type ReactNode } from 'react';
import { useSightings, type SightingsContextValue } from './useSightings';

const SightingsContext = createContext<SightingsContextValue | null>(null);

export function SightingsProvider({ children }: { children: ReactNode }) {
  const value = useSightings();
  return (
    <SightingsContext.Provider value={value}>{children}</SightingsContext.Provider>
  );
}

export function useSightingsContext(): SightingsContextValue {
  const context = useContext(SightingsContext);
  if (!context) {
    throw new Error('useSightingsContext must be used within SightingsProvider');
  }
  return context;
}
