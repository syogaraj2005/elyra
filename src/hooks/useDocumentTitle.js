import { useEffect } from 'react';
import { BRAND } from '../utils/constants';

/**
 * Updates the browser tab title for the current route.
 * @param {string} title
 */
export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${BRAND.name}` : BRAND.name;
  }, [title]);
}
