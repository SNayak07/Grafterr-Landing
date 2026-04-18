import styled, { keyframes, css } from 'styled-components';
import PropTypes from 'prop-types';
import GradientText from '../ui/GradientText';
import GradientButton from '../ui/GradientButton';
import FloatingShape from '../ui/FloatingShape';
import { HeroSkeleton } from '../ui/Skeleton';

const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(28px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Section = styled.section`
  position: relative;
  overflow: hidden;
  padding: 6rem var(--container-padding) 5rem;
  text-align: center;
  background: #fff;
`;

const Inner = styled.div`
  position: relative;
  z-index: 1;
  max-width: 600px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.25rem;

  opacity: 0;
  ${({ $loaded }) =>
    $loaded &&
    css`
      animation: ${fadeInUp} 0.7s ease forwards;
    `}
`;

const Headline = styled.h1`
  font-size: clamp(2rem, 5vw, 2.75rem);
  font-weight: 800;
  line-height: 1.18;
  letter-spacing: -0.03em;
  color: var(--color-text-primary);
`;

const Subheadline = styled.p`
  font-size: var(--font-size-base);
  color: var(--color-text-secondary);
  line-height: 1.65;
  max-width: 440px;

  strong {
    color: var(--color-text-primary);
    font-weight: 600;
  }
`;

const ErrorMessage = styled.p`
  color: #ef4444;
  font-weight: 500;
`;

const RetryButton = styled.button`
  padding: 0.6rem 1.5rem;
  background: var(--gradient-cta);
  color: #fff;
  border-radius: var(--radius-full);
  font-family: var(--font-family);
  font-weight: 500;
  font-size: var(--font-size-sm);
  cursor: pointer;
  border: none;
  transition: transform var(--transition-base), box-shadow var(--transition-base);

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 8px 24px rgba(249, 115, 22, 0.35);
  }
`;

const HeroSection = ({ data, loading, error, onRetry }) => {
  if (loading) return <Section><HeroSkeleton /></Section>;

  if (error) {
    return (
      <Section>
        <Inner $loaded>
          <ErrorMessage>Failed to load hero content.</ErrorMessage>
          <RetryButton onClick={onRetry}>Retry</RetryButton>
        </Inner>
      </Section>
    );
  }

  if (!data) return null;

  const { headlinePrefix, headlineGradient, subheadline, cta, decorativeShapes } = data;

  return (
    <Section>
      {decorativeShapes?.map((shape) => (
        <FloatingShape key={shape.id} shape={shape} />
      ))}

      <Inner $loaded>
        <Headline>
          {headlinePrefix}{' '}
          <GradientText>{headlineGradient}</GradientText>
        </Headline>
        <Subheadline
          dangerouslySetInnerHTML={{ __html: subheadline }}
        />
        <GradientButton label={cta.label} href={cta.href} />
      </Inner>
    </Section>
  );
};

HeroSection.propTypes = {
  data: PropTypes.object,
  loading: PropTypes.bool,
  error: PropTypes.string,
  onRetry: PropTypes.func,
};

export default HeroSection;
