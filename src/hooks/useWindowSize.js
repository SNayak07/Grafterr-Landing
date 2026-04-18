import { useState, useEffect } from 'react';

export const useWindowSize = () => {
  const [width, setWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );
  useEffect(() => {
    const handler = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);
  return { width };
};

export const getItemsPerView = width => {
  if (width < 768)  return 1;
  if (width < 1024) return 2;
  return 3;
};
