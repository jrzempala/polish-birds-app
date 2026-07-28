import { useMemo, useState } from 'react';
import { isValidDate, isValidPlace, todayIsoDate } from '../utils/validation';

interface SightingFormProps {
  onSubmit: (date: string, place: string) => void;
}

export function SightingForm({ onSubmit }: SightingFormProps) {
  const [date, setDate] = useState(todayIsoDate);
  const [place, setPlace] = useState('');

  const canSubmit = useMemo(
    () => isValidDate(date) && isValidPlace(place),
    [date, place],
  );

  return (
    <form
      className="sighting-form"
      onSubmit={(event) => {
        event.preventDefault();
        if (!canSubmit) return;
        onSubmit(date, place.trim());
      }}
    >
      <h3 className="sighting-form__title">Log sighting</h3>
      <label className="sighting-form__field">
        <span>Date</span>
        <input
          type="date"
          value={date}
          max={todayIsoDate()}
          required
          onChange={(event) => setDate(event.target.value)}
        />
      </label>
      <label className="sighting-form__field">
        <span>Place</span>
        <input
          type="text"
          value={place}
          placeholder="Where did you see it?"
          minLength={2}
          required
          onChange={(event) => setPlace(event.target.value)}
        />
      </label>
      <button type="submit" className="sighting-form__submit" disabled={!canSubmit}>
        Mark as spotted
      </button>
    </form>
  );
}
