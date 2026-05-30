import { Icon } from './Icon';

interface BrowserMenuProps {
  onNewTab: () => void;
  onHome: () => void;
  onSettings: () => void;
  onClearData: () => void;
  onPrint: () => void;
  onFind: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
}

export const BrowserMenu = ({ onNewTab, onHome, onSettings, onClearData, onPrint, onFind, onZoomIn, onZoomOut }: BrowserMenuProps) => (
  <div className="browser-menu" role="menu" aria-label="ZeroVex menu">
    <button type="button" role="menuitem" onClick={onNewTab}><span>New tab</span><kbd>Ctrl+T</kbd></button>
    <button type="button" role="menuitem" onClick={onHome}><span>Start page</span><kbd>Home</kbd></button>
    <div className="menu-separator" />
    <button type="button" role="menuitem" onClick={onFind}><span>Find on page</span><kbd>Ctrl+F</kbd></button>
    <button type="button" role="menuitem" onClick={onPrint}><span>Print</span><kbd>Ctrl+P</kbd></button>
    <div className="menu-zoom">
      <span>Zoom</span>
      <button type="button" aria-label="Zoom out" onClick={onZoomOut}>−</button>
      <strong>100%</strong>
      <button type="button" aria-label="Zoom in" onClick={onZoomIn}>+</button>
    </div>
    <div className="menu-separator" />
    <button type="button" role="menuitem" onClick={onClearData}><span>Clear history/data</span></button>
    <button type="button" role="menuitem" onClick={onSettings}><span>Settings</span><Icon name="settings" size={15} /></button>
  </div>
);
