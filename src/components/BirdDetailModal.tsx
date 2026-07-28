import { useEffect } from 'react';
import type { Bird } from '../types';
import { PRESENCE_LABELS } from '../constants';
import { useLanguage } from '../hooks/useLanguage';
import { getBirdName } from '../utils/birdName';
import { BirdImage } from './BirdTile';
import { SightingForm } from './SightingForm';

interface BirdDetailModalProps {
  bird: Bird;
  onClose: () => void;
  onSubmitSighting: (date: string, place: string) => void;
}

export function BirdDetailModal({ bird, onClose, onSubmitSighting }: BirdDetailModalProps) {
  const { language } = useLanguage();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose} role="presentation">
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="bird-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className="modal__close" onClick={onClose} aria-label="Close">
          ×
        </button>
        <BirdImage bird={bird} className="modal__image" />
        <h2 id="bird-modal-title" className="modal__title">
          {getBirdName(bird, language)}
        </h2>
        <dl className="modal__details">
          <div>
            <dt>Description</dt>
            <dd>{bird.description}</dd>
          </div>
          <div>
            <dt>Habitat</dt>
            <dd>{bird.habitat}</dd>
          </div>
          <div>
            <dt>Size</dt>
            <dd>{bird.size}</dd>
          </div>
          <div>
            <dt>Presence in Poland</dt>
            <dd>{PRESENCE_LABELS[bird.presencePeriod]}</dd>
          </div>
        </dl>
        <SightingForm
          onSubmit={(date, place) => {
            onSubmitSighting(date, place);
            onClose();
          }}
        />
      </div>
    </div>
  );
}
