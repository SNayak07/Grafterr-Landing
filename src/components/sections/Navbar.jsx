import styled from 'styled-components';
import PropTypes from 'prop-types';
import GradientButton from '../ui/GradientButton';

const Nav = styled.nav`
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--color-border);
`;

const Inner = styled.div`
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 0 var(--container-padding);
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
`;

const LogoImg = styled.img`
  height: 28px;
  width: auto;
  display: block;
`;

const LogoFallback = styled.span`
  font-size: 1.375rem;
  font-weight: 800;
  color: var(--color-text-primary);
  letter-spacing: -0.03em;
`;

const Links = styled.ul`
  display: flex;
  list-style: none;
  gap: 2rem;
  align-items: center;

  @media (max-width: 640px) {
    display: none;
  }
`;

const NavLink = styled.a`
  font-size: var(--font-size-sm);
  font-weight: 500;
  color: var(--color-text-secondary);
  transition: color var(--transition-fast);

  &:hover {
    color: var(--color-text-primary);
  }
`;

const Navbar = ({ data }) => {
  if (!data) return null;
  const { logo, links, cta } = data;

  return (
    <Nav>
      <Inner>
        {logo?.src ? (
          <a href="/">
            <LogoImg src={logo.src} alt={logo.alt || 'Grafterr'} />
          </a>
        ) : (
          <LogoFallback>Grafterr</LogoFallback>
        )}
        <Links>
          {links.map((link) => (
            <li key={link.id}>
              <NavLink href={link.href}>{link.label}</NavLink>
            </li>
          ))}
        </Links>
        <GradientButton label={cta.label} href={cta.href} />
      </Inner>
    </Nav>
  );
};

Navbar.propTypes = {
  data: PropTypes.shape({
    logo: PropTypes.shape({ src: PropTypes.string, alt: PropTypes.string }),
    links: PropTypes.array,
    cta: PropTypes.object,
  }),
};

export default Navbar;
