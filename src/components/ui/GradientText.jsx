import styled from 'styled-components';
import PropTypes from 'prop-types';

const StyledGradientText = styled.span`
  background: var(--gradient-headline);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  color: transparent;
  display: inline;
`;

const GradientText = ({ children, className }) => (
  <StyledGradientText className={className}>{children}</StyledGradientText>
);

GradientText.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
};

export default GradientText;
