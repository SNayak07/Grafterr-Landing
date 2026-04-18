import styled, { keyframes, css } from 'styled-components';
import PropTypes from 'prop-types';

const float1 = keyframes`
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  33% { transform: translateY(-12px) rotate(5deg); }
  66% { transform: translateY(6px) rotate(-3deg); }
`;

const float2 = keyframes`
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  33% { transform: translateY(10px) rotate(-6deg); }
  66% { transform: translateY(-8px) rotate(4deg); }
`;

const ShapeBase = styled.div`
  position: absolute;
  pointer-events: none;
  z-index: 0;
  ${({ $top }) => $top && `top: ${$top};`}
  ${({ $bottom }) => $bottom && `bottom: ${$bottom};`}
  ${({ $left }) => $left && `left: ${$left};`}
  ${({ $right }) => $right && `right: ${$right};`}
  animation: ${({ $variant }) => ($variant === 1 ? css`${float1}` : css`${float2}`)} 
    ${({ $duration }) => $duration || '4s'} ease-in-out infinite;
  animation-delay: ${({ $delay }) => $delay || '0s'};
`;

const Circle = styled(ShapeBase)`
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
  background: ${({ $color }) => $color};
  border-radius: 50%;
  clip-path: polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%);
  /* Tear-drop / organic shape matching Figma */
  clip-path: none;
  border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
`;

const Rectangle = styled(ShapeBase)`
  width: ${({ $width }) => $width}px;
  height: ${({ $height }) => $height}px;
  background: ${({ $color }) => $color};
  border-radius: 3px;
  transform-origin: center center;
`;

const FloatingShape = ({ shape }) => {
  const { type, color, size, width, height, position, id } = shape;
  const variant = id.includes('teal') ? 1 : 2;
  const delay = id.includes('teal') ? '0s' : '1.5s';
  const duration = id.includes('teal') ? '5s' : '4.2s';

  const props = {
    $top: position.top,
    $left: position.left,
    $right: position.right,
    $bottom: position.bottom,
    $color: color,
    $variant: variant,
    $delay: delay,
    $duration: duration,
  };

  if (type === 'circle') {
    return <Circle $size={size} {...props} />;
  }
  return <Rectangle $width={width} $height={height} {...props} />;
};

FloatingShape.propTypes = {
  shape: PropTypes.shape({
    id: PropTypes.string.isRequired,
    type: PropTypes.oneOf(['circle', 'rectangle']).isRequired,
    color: PropTypes.string.isRequired,
    size: PropTypes.number,
    width: PropTypes.number,
    height: PropTypes.number,
    position: PropTypes.object.isRequired,
  }).isRequired,
};

export default FloatingShape;
