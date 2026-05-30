import { Icon } from './Icon';

interface NavControlsProps {
  canGoBack: boolean;
  canGoForward: boolean;
  isLoading: boolean;
  onBack: () => void;
  onForward: () => void;
  onReload: () => void;
  onHome: () => void;
}

export const NavControls = ({ canGoBack, canGoForward, isLoading, onBack, onForward, onReload, onHome }: NavControlsProps) => (
  <div className="nav-controls" aria-label="Navigation controls">
    <button className="chrome-button" type="button" aria-label="Back" disabled={!canGoBack} onClick={onBack}>
      <Icon name="back" />
    </button>
    <button className="chrome-button" type="button" aria-label="Forward" disabled={!canGoForward} onClick={onForward}>
      <Icon name="forward" />
    </button>
    <button className="chrome-button" type="button" aria-label={isLoading ? 'Stop' : 'Reload'} onClick={onReload}>
      <Icon name={isLoading ? 'stop' : 'reload'} />
    </button>
    <button className="chrome-button" type="button" aria-label="Home" onClick={onHome}>
      <Icon name="home" />
    </button>
  </div>
);
