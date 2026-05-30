import { useState } from 'react';
import type { FormEvent } from 'react';
import type { StoredBookmark, StoredHistoryEntry } from '../../main/store';
import { Icon } from './Icon';

interface StartPageProps {
  onNavigate: (input: string) => void;
  onOpenSettings: () => void;
  quickSitesEnabled: boolean;
  quickSites: StoredBookmark[];
  history: StoredHistoryEntry[];
}

export const StartPage = ({ onNavigate, onOpenSettings, quickSitesEnabled, quickSites, history }: StartPageProps) => {
  const [query, setQuery] = useState('');

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onNavigate(query);
  };

  return (
    <main className="start-page">
      <div className="atmosphere" aria-hidden="true" />
      <section className="hero-orbit" aria-label="ZeroVex start page">
        <div className="zvx-mark">Z</div>
        <p className="brand-kicker">ZeroVex</p>
        <form className="hero-search" onSubmit={submit}>
          <Icon name="search" size={24} />
          <input
            autoFocus
            aria-label="Search the web or enter URL"
            value={query}
            placeholder="Search the web or enter URL..."
            onChange={(event) => setQuery(event.currentTarget.value)}
          />
        </form>
        {quickSitesEnabled ? (
          <div className="site-grid" aria-label="Quick sites">
            {(quickSites.length ? quickSites : history.slice(0, 6)).map((site) => (
              <button key={site.id} type="button" onClick={() => onNavigate(site.url)}>
                <span>{site.title.slice(0, 1).toUpperCase()}</span>
                <strong>{site.title}</strong>
              </button>
            ))}
            {quickSites.length === 0 && history.length === 0 ? (
              <button type="button" onClick={onOpenSettings}>
                <Icon name="plus" />
                <strong>Add sites</strong>
              </button>
            ) : null}
          </div>
        ) : null}
        <div className="project-links" aria-label="Project links">
          <button type="button" onClick={() => onNavigate('https://t.me/zerovex1337')}>Telegram</button>
          <span />
          <button type="button" onClick={() => onNavigate('https://github.com/tikzek1337/zerovex')}>GitHub</button>
        </div>
      </section>
    </main>
  );
};
