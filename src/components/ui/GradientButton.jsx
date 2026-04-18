import styled, { keyframes } from 'styled-components';
import PropTypes from 'prop-types';

const shimmer = keyframes`
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
`;

const StyledButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem 2rem;
  background: var(--gradient-cta);
  background-size: 200% auto;
  color: #fff;
  font-family: var(--font-family);
  font-size: var(--font-size-sm);
  font-weight: 500;
  border-radius: var(--radius-full);
  cursor: pointer;
  border: none;
  transition: transform var(--transition-base), box-shadow var(--transition-base);
  letter-spacing: 0.01em;
  white-space: nowrap;
  position: relative;
  overflow: hidden;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 8px 24px rgba(249, 115, 22, 0.35);
    animation: ${shimmer} 1.2s linear infinite;
  }

  &:active {
    transform: translateY(0);
  }
`;

const GradientButton = ({ label, href, onClick }) => (
  <StyledButton href={href} onClick={onClick}>
    {label}
  </StyledButton>
);

GradientButton.propTypes = {
  label: PropTypes.string.isRequired,
  href: PropTypes.string,
  onClick: PropTypes.func,
};

export default GradientButton;
