import { Fragment } from 'react';
import { PRESETS } from '../lib/dateRange';

function DateRangeFilter({ value, onChange }) {
  const setPreset = (preset) => {
    if (preset === 'custom' && value.preset !== 'custom') {
      onChange({ preset, from: '', to: '' });
    } else {
      onChange({ ...value, preset });
    }
  };
  const setFrom = (from) => onChange({ ...value, preset: 'custom', from });
  const setTo = (to) => onChange({ ...value, preset: 'custom', to });

  return (
    <div className="scope-controls" role="group" aria-label="Date range">
      <div className="scope-presets">
        {PRESETS.map((p, i) => (
          <Fragment key={p.id}>
            {i > 0 && <span className="scope-sep" aria-hidden="true">·</span>}
            <button
              type="button"
              className={`scope-preset ${value.preset === p.id ? 'active' : ''}`}
              aria-pressed={value.preset === p.id}
              onClick={() => setPreset(p.id)}
            >
              {p.short}
            </button>
          </Fragment>
        ))}
      </div>

      {value.preset === 'custom' && (
        <span className="scope-dates">
          <input
            type="date"
            aria-label="From"
            autoComplete="off"
            className={value.from ? '' : 'is-empty'}
            value={value.from || ''}
            onChange={(e) => setFrom(e.target.value)}
          />
          <span className="dash" aria-hidden="true">—</span>
          <input
            type="date"
            aria-label="To"
            autoComplete="off"
            className={value.to ? '' : 'is-empty'}
            value={value.to || ''}
            onChange={(e) => setTo(e.target.value)}
          />
        </span>
      )}
    </div>
  );
}

export default DateRangeFilter;
