import styled from 'styled-components';
import PropTypes from 'prop-types';

const Card = styled.div`
  background: #fff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  flex-shrink: 0;
  transition: transform var(--transition-base), box-shadow var(--transition-base);
  display: flex;
  flex-direction: column;

  &:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-lg);
  }
`;

const CardHeader = styled.div`
  padding: 1.25rem 1.5rem 0.75rem;
`;

const CardTitle = styled.h3`
  font-size: var(--font-size-lg);
  font-weight: 600;
  color: var(--color-text-primary);
  letter-spacing: -0.01em;
`;

const ImageWrapper = styled.div`
  flex: 1;
  padding: 1rem 0.5rem 0;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  overflow: hidden;
  min-height: 220px;
  background: #f8f8f8;

  img {
    max-height: 220px;
    width: 100%;
    object-fit: contain;
    object-position: bottom center;
  }
`;

const ProductCard = ({ product }) => {
  const { title, image, imageAlt } = product;

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <ImageWrapper>
        <img src={image} alt={imageAlt} loading="lazy" />
      </ImageWrapper>
    </Card>
  );
};

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    imageAlt: PropTypes.string.isRequired,
    description: PropTypes.string,
  }).isRequired,
};

export default ProductCard;
