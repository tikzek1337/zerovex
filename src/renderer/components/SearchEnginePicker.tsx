import { useState } from 'react';
import type { SearchEngineId } from '../../main/store';
import { searchEngines } from '../lib/search';

interface SearchEnginePickerProps {
  value: SearchEngineId;
  onChange: (value: SearchEngineId) => void;
}

export const SearchEnginePicker = ({ value, onChange }: SearchEnginePickerProps) => {
  const [open, setOpen] = useState(false);
  const selected = searchEngines.find((engine) => engine.id === value) ?? searchEngines[0];

  return (
    <div className="engine-picker">
      <button type="button" className="engine-trigger" onClick={() => setOpen((next) => !next)}>
        <span>{selected.label}</span>
        <small>{selected.url.replace('https://', '').split('/')[0]}</small>
      </button>
      {open ? (
        <div className="engine-popover">
          {searchEngines.map((engine) => (
            <button
              key={engine.id}
              type="button"
              className={engine.id === value ? 'selected' : ''}
              onClick={() => {
                onChange(engine.id);
                setOpen(false);
              }}
            >
              <span>{engine.label}</span>
              <small>{engine.url.replace('https://', '').split('/')[0]}</small>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
};
