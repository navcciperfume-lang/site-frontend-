import { useEffect } from 'react';

/**
 * Sets the document title and relevant meta tags for the current page.
 */
export function useDocumentTitle(title?: string) {
  useEffect(() => {
    const prev = document.title;
    if (title) {
      document.title = `${title} | NAVCCI`;
    }
    return () => {
      document.title = prev;
    };
  }, [title]);
}
