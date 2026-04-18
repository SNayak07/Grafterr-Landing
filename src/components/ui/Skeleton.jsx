import styled, { keyframes } from 'styled-components';
import PropTypes from 'prop-types';

const shimmer = keyframes`
  0% { background-position: -600px 0; }
  100% { background-position: 600px 0; }
`;

const SkeletonBase = styled.div`
  background: linear-gradient(
    90deg,
    #ebebeb 25%,
    #f5f5f5 50%,
    #ebebeb 75%
  );
  background-size: 600px 100%;
  animation: ${shimmer} 1.4s ease-in-out infinite;
  border-radius: ${({ $radius }) => $radius || '0.5rem'};
  width: ${({ $width }) => $width || '100%'};
  height: ${({ $height }) => $height || '1rem'};
  display: block;
`;

export const Skeleton = ({ width, height, radius, className }) => (
  <SkeletonBase $width={width} $height={height} $radius={radius} className={className} />
);

Skeleton.propTypes = {
  width: PropTypes.string,
  height: PropTypes.string,
  radius: PropTypes.string,
  className: PropTypes.string,
};

const HeroSkeletonWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  padding: 4rem 1rem;
  max-width: 580px;
  margin: 0 auto;
`;

const CardSkeletonWrapper = styled.div`
  background: #fff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  padding: 1.25rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  min-height: 300px;
`;

const FeaturesSkeletonWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  align-items: center;
  padding: 4rem 1rem;
`;

const FeaturesSkeletonGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  width: 100%;
  max-width: 1100px;

  @media (max-width: 1023px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 767px) {
    grid-template-columns: 1fr;
  }
`;

export const HeroSkeleton = () => (
  <HeroSkeletonWrapper>
    <Skeleton height="3rem" width="60%" />
    <Skeleton height="3rem" width="80%" />
    <Skeleton height="1rem" width="90%" />
    <Skeleton height="1rem" width="75%" />
    <Skeleton height="2.75rem" width="8rem" radius="9999px" />
  </HeroSkeletonWrapper>
);

export const CardSkeleton = () => (
  <CardSkeletonWrapper>
    <Skeleton height="1.25rem" width="50%" />
    <Skeleton height="200px" radius="0.5rem" />
  </CardSkeletonWrapper>
);

export const FeaturesSkeleton = () => (
  <FeaturesSkeletonWrapper>
    <Skeleton height="2.5rem" width="50%" />
    <Skeleton height="1rem" width="70%" />
    <FeaturesSkeletonGrid>
      <CardSkeleton />
      <CardSkeleton />
      <CardSkeleton />
    </FeaturesSkeletonGrid>
  </FeaturesSkeletonWrapper>
);

export default Skeleton;
