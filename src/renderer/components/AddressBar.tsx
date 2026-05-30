import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Icon } from './Icon';

interface AddressBarProps {
  value: string;
  onSubmit: (value: string) => void;
}

export const AddressBar = ({ value, onSubmit }: AddressBarProps) => {
  const [draft, setDraft] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setDraft(value);
  }, [value]);

  useEffect(() => {
    const listener = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'l') {
        event.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
      }
    };
    window.addEventListener('keydown', listener);
    return () => window.removeEventListener('keydown', listener);
  }, []);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit(draft);
    inputRef.current?.blur();
  };

  return (
    <form className="address-bar" onSubmit={submit}>
      <Icon name="shield" size={17} />
      <input
        ref={inputRef}
        aria-label="Search or enter address"
        value={draft}
        placeholder="Search or enter address"
        onChange={(event) => setDraft(event.currentTarget.value)}
      />
      <button className="address-star" type="button" aria-label="Bookmark this page">
        <Icon name="bookmark" size={17} />
      </button>
    </form>
  );
};
