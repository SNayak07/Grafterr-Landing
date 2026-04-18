import { useState, useEffect, useCallback } from 'react';
import styled, { keyframes, css } from 'styled-components';
import PropTypes from 'prop-types';
import ProductCard from '../ui/ProductCard';
import Carousel from '../ui/Carousel';
import { FeaturesSkeleton } from '../ui/Skeleton';

const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(28px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Section = styled.section`
  padding: 5rem var(--container-padding) 5rem;
  background: #fff;
`;

const Inner = styled.div`
  max-width: var(--container-max);
  margin: 0 auto;

  opacity: 0;
  ${({ $loaded }) =>
    $loaded &&
    css`
      animation: ${fadeInUp} 0.7s ease 0.1s forwards;
    `}
`;

const SectionHead = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const SectionTitle = styled.h2`
  font-size: clamp(1.75rem, 4vw, 2.4rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.2;
  color: var(--color-text-primary);
  margin-bottom: 0.75rem;
`;

const AccentText = styled.span`
  color: var(--color-grafterr-orange);
`;

const Subtitle = styled.p`
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  max-width: 520px;
  margin: 0 auto 1.5rem;
  line-height: 1.65;
`;

const Divider = styled.div`
  width: 60px;
  height: 3px;
  background: linear-gradient(90deg, #3b82f6, #f97316);
  border-radius: 2px;
  margin: 0 auto;
`;

const ErrorBox = styled.div`
  text-align: center;
  padding: 3rem;
  color: #ef4444;
  font-weight: 500;
`;

const RetryButton = styled.button`
  margin-top: 1rem;
  padding: 0.6rem 1.5rem;
  background: var(--gradient-cta);
  color: #fff;
  border-radius: 9999px;
  font-family: var(--font-family);
  font-weight: 500;
  font-size: 0.875rem;
  cursor: pointer;
  border: none;
  display: block;
  margin: 1rem auto 0;
`;

const getItemsPerView = () => {
  const w = window.innerWidth;
  if (w < 768) return 1;
  if (w < 1024) return 2;
  return 3;
};

const FeaturesSection = ({ data, loading, error, onRetry }) => {
  const [itemsPerView, setItemsPerView] = useState(getItemsPerView());

  const handleResize = useCallback(() => {
    setItemsPerView(getItemsPerView());
  }, []);

  useEffect(() => {
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [handleResize]);

  if (loading) return <Section><FeaturesSkeleton /></Section>;

  if (error) {
    return (
      <Section>
        <ErrorBox>
          Failed to load features content.
          <RetryButton onClick={onRetry}>Retry</RetryButton>
        </ErrorBox>
      </Section>
    );
  }

  if (!data) return null;

  const { title, titleAccent, titleSuffix, subtitle, products } = data;

  return (
    <Section id="products">
      <Inner $loaded>
        <SectionHead>
          <SectionTitle>
            {title} <AccentText>{titleAccent}</AccentText> {titleSuffix}
          </SectionTitle>
          <Subtitle>{subtitle}</Subtitle>
          <Divider />
        </SectionHead>

        <Carousel
          items={products}
          itemsPerView={itemsPerView}
          renderItem={(product) => (
            <ProductCard key={product.id} product={product} />
          )}
        />
      </Inner>
    </Section>
  );
};

FeaturesSection.propTypes = {
  data: PropTypes.object,
  loading: PropTypes.bool,
  error: PropTypes.string,
  onRetry: PropTypes.func,
};

export default FeaturesSection;
