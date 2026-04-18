import { useState, useCallback, useRef, useEffect } from 'react';

const useCarousel = (itemCount, itemsPerView = 3) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef(null);
  const touchEndX = useRef(null);

  const maxIndex = Math.max(0, itemCount - itemsPerView);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
  }, [maxIndex]);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  const canGoNext = currentIndex < maxIndex;
  const canGoPrev = currentIndex > 0;

  const handleTouchStart = useCallback((e) => {
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = null;
  }, []);

  const handleTouchMove = useCallback((e) => {
    touchEndX.current = e.touches[0].clientX;
  }, []);

  const handleTouchEnd = useCallback(() => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  }, [goNext, goPrev]);

  // Reset index if itemsPerView changes (responsive)
  useEffect(() => {
    setCurrentIndex(0);
  }, [itemsPerView]);

  return {
    currentIndex,
    canGoNext,
    canGoPrev,
    goNext,
    goPrev,
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
  };
};

export default useCarousel;
