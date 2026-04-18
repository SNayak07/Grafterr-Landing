import styled from 'styled-components';
import PropTypes from 'prop-types';
import useCarousel from '../../hooks/useCarousel';

const CarouselWrapper = styled.div`
  position: relative;
  width: 100%;
  overflow: hidden;
`;

/*
  Each item is: (100% - gaps_total) / itemsPerView
  Gap total = (itemsPerView - 1) * GAP_PX

  translateX per step = one item width + one gap
  = (100% / itemsPerView) - (gaps / itemsPerView) + gap
  = 100% / itemsPerView + gap * (1 - 1/itemsPerView)

  Simplest correct formula:
  offset = currentIndex * (itemWidth + gap)
  itemWidth = (containerWidth - (n-1)*gap) / n
  → in % terms: (100% - (n-1)*GAP_PX) / n  per item
  → one step = itemWidth + gap = (100% - (n-1)*GAP_PX)/n + GAP_PX
             = (100% + GAP_PX) / n

  So: translateX = -currentIndex * (100% + GAP_PX) / n
*/
const CarouselTrack = styled.div`
  display: flex;
  gap: ${({ $gap }) => $gap}px;
  transition: transform var(--carousel-transition);
  transform: translateX(
    calc(
      -${({ $currentIndex }) => $currentIndex} *
      ((100% + ${({ $gap }) => $gap}px) / ${({ $itemsPerView }) => $itemsPerView})
    )
  );
  will-change: transform;

  & > * {
    flex: 0 0 calc(
      (100% - ${({ $itemsPerView, $gap }) => ($itemsPerView - 1) * $gap}px) /
      ${({ $itemsPerView }) => $itemsPerView}
    );
    min-width: 0;
  }
`;

const ArrowsRow = styled.div`
  display: flex;
  justify-content: center;
  gap: 0.75rem;
  margin-top: 2rem;
`;

const ArrowButton = styled.button`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1.5px solid var(--color-border);
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'pointer')};
  opacity: ${({ disabled }) => (disabled ? 0.4 : 1)};
  transition: background var(--transition-fast), border-color var(--transition-fast), box-shadow var(--transition-fast);
  color: var(--color-text-primary);

  &:not(:disabled):hover {
    background: var(--color-text-primary);
    border-color: var(--color-text-primary);
    color: #fff;
    box-shadow: var(--shadow-md);
  }

  svg {
    width: 16px;
    height: 16px;
  }
`;

const GAP_PX = 24;

const Carousel = ({ items, itemsPerView = 3, renderItem }) => {
  const {
    currentIndex, canGoNext, canGoPrev, goNext, goPrev,
    handleTouchStart, handleTouchMove, handleTouchEnd,
  } = useCarousel(items.length, itemsPerView);

  return (
    <>
      <CarouselWrapper
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <CarouselTrack
          $currentIndex={currentIndex}
          $itemsPerView={itemsPerView}
          $gap={GAP_PX}
        >
          {items.map((item) => renderItem(item))}
        </CarouselTrack>
      </CarouselWrapper>

      <ArrowsRow>
        <ArrowButton onClick={goPrev} disabled={!canGoPrev} aria-label="Previous">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </ArrowButton>
        <ArrowButton onClick={goNext} disabled={!canGoNext} aria-label="Next">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </ArrowButton>
      </ArrowsRow>
    </>
  );
};

Carousel.propTypes = {
  items: PropTypes.array.isRequired,
  itemsPerView: PropTypes.number,
  renderItem: PropTypes.func.isRequired,
};

export default Carousel;
