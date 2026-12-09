import { useEffect } from 'react';
import { profile } from '@/data/profile';

const BASE = `${profile.name} – Frontend Developer`;

// Sets the browser tab title for each page, e.g. "OpenAisle case study | Suprakash Ballav"
export const useDocumentTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} | ${profile.name}` : BASE;
  }, [title]);
};
