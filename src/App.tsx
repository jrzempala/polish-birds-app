import { useMemo, useState } from 'react';
import birdsData from './data/birds.json';
import type { Bird, Tab } from './types';
import { LanguageProvider } from './hooks/useLanguage';
import { SightingsProvider, useSightingsContext } from './hooks/SightingsProvider';
import { LanguageToggle } from './components/LanguageToggle';
import { BirdGrid } from './components/BirdGrid';
import { BirdDetailModal } from './components/BirdDetailModal';
import { HistoryList } from './components/HistoryList';

const birds = birdsData as Bird[];

function AppContent() {
  const [tab, setTab] = useState<Tab>('birds');
  const [selectedBird, setSelectedBird] = useState<Bird | null>(null);
  const { sightings, addSighting, isSpotted } = useSightingsContext();

  const birdsById = useMemo(
    () => new Map(birds.map((bird) => [bird.id, bird])),
    [],
  );

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-header__title">Polish Birds</h1>
        <LanguageToggle />
        <nav className="tab-nav" aria-label="Main">
          <button
            type="button"
            className={tab === 'birds' ? 'tab-nav__btn is-active' : 'tab-nav__btn'}
            onClick={() => setTab('birds')}
          >
            Birds
          </button>
          <button
            type="button"
            className={tab === 'history' ? 'tab-nav__btn is-active' : 'tab-nav__btn'}
            onClick={() => setTab('history')}
          >
            History
          </button>
        </nav>
      </header>

      <main className="app-main">
        {tab === 'birds' ? (
          <BirdGrid
            birds={birds}
            isSpotted={isSpotted}
            onSelectBird={setSelectedBird}
          />
        ) : (
          <HistoryList sightings={sightings} birdsById={birdsById} />
        )}
      </main>

      {selectedBird && (
        <BirdDetailModal
          bird={selectedBird}
          onClose={() => setSelectedBird(null)}
          onSubmitSighting={(date, place) => addSighting(selectedBird.id, date, place)}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <SightingsProvider>
        <AppContent />
      </SightingsProvider>
    </LanguageProvider>
  );
}
