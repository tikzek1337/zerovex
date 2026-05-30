import { Icon } from './Icon';

interface ErrorPageProps {
  url: string;
  message: string;
  onRetry: () => void;
}

export const ErrorPage = ({ url, message, onRetry }: ErrorPageProps) => (
  <main className="error-page">
    <div className="error-card">
      <Icon name="shield" size={34} />
      <h1>Page failed to load</h1>
      <p>{url}</p>
      <p className="muted">{message}</p>
      <button type="button" onClick={onRetry}>Retry</button>
    </div>
  </main>
);
