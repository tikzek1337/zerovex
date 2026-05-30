import type { BrowserTab } from '../state/tabs';
import { Icon } from './Icon';

interface TabStripProps {
  tabs: BrowserTab[];
  activeTabId: string;
  onActivate: (id: string) => void;
  onClose: (id: string) => void;
  onNewTab: () => void;
}

export const TabStrip = ({ tabs, activeTabId, onActivate, onClose, onNewTab }: TabStripProps) => (
  <div className="tab-strip" role="tablist" aria-label="Open tabs">
    <div className="traffic-lights" aria-hidden="true">
      <span className="traffic-light close" />
      <span className="traffic-light minimize" />
      <span className="traffic-light maximize" />
    </div>
    {tabs.map((tab) => (
      <button
        key={tab.id}
        type="button"
        role="tab"
        aria-selected={tab.id === activeTabId}
        className={`tab-pill ${tab.id === activeTabId ? 'active' : ''}`}
        onClick={() => onActivate(tab.id)}
      >
        <span className="tab-glyph">Z</span>
        <span className="tab-title">{tab.title}</span>
        <span
          role="button"
          tabIndex={0}
          className="tab-close"
          aria-label={`Close ${tab.title}`}
          onClick={(event) => {
            event.stopPropagation();
            onClose(tab.id);
          }}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              event.stopPropagation();
              onClose(tab.id);
            }
          }}
        >
          <Icon name="close" size={13} />
        </span>
      </button>
    ))}
    <button className="new-tab-button" type="button" aria-label="New tab" onClick={onNewTab}>
      <Icon name="plus" size={18} />
    </button>
  </div>
);
