import { useState } from 'react';
import { markFirstRunComplete } from '../state/firstRun';
import { Icon } from './Icon';

interface WelcomeModalProps {
  onClose: () => void;
  onNavigate: (url: string) => void;
}

export const WelcomeModal = ({ onClose, onNavigate }: WelcomeModalProps) => {
  const [dontShow, setDontShow] = useState(true);

  const finish = async () => {
    if (dontShow) {
      await markFirstRunComplete();
    }
    onClose();
  };

  return (
    <div className="welcome-backdrop" role="presentation">
      <section className="welcome-modal" role="dialog" aria-modal="true" aria-labelledby="welcome-title">
        <div className="welcome-mark">ZVX</div>
        <p className="eyebrow">Welcome to ZeroVex</p>
        <h1 id="welcome-title">A quiet Chromium workspace for fast private browsing.</h1>
        <p>
          ZeroVex is built around local settings, no telemetry, no account layer and a compact obsidian interface shaped for focus.
        </p>
        <div className="welcome-actions">
          <button className="primary-button" type="button" onClick={finish}>
            Start browsing
          </button>
          <button type="button" onClick={() => onNavigate('https://t.me/zerovex1337')}>
            Telegram <Icon name="external" size={14} />
          </button>
          <button type="button" onClick={() => onNavigate('https://github.com/tikzek1337/zerovex')}>
            GitHub <Icon name="external" size={14} />
          </button>
        </div>
        <label className="welcome-check">
          <input type="checkbox" checked={dontShow} onChange={(event) => setDontShow(event.currentTarget.checked)} />
          <span>Don’t show again</span>
        </label>
      </section>
    </div>
  );
};
