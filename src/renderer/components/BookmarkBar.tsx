import type { StoredBookmark } from '../../main/store';
import { Icon } from './Icon';

interface BookmarkBarProps {
  bookmarks: StoredBookmark[];
  onOpen: (url: string) => void;
}

export const BookmarkBar = ({ bookmarks, onOpen }: BookmarkBarProps) => (
  <nav className="bookmark-bar" aria-label="Bookmarks">
    {bookmarks.map((bookmark, index) => (
      <button key={bookmark.id} className="bookmark-link" type="button" onClick={() => onOpen(bookmark.url)}>
        {index === 0 ? <Icon name="grid" size={15} /> : null}
        <span>{bookmark.title}</span>
      </button>
    ))}
  </nav>
);
