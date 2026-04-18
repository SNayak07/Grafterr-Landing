// src/components/ui/Navbar.jsx
import styled, { keyframes } from 'styled-components';
import GradientButton from './GradientButton';
import SkeletonBase from './Skeleton';

const slideDown = keyframes`
  from { opacity: 0; transform: translateY(-16px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Nav = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  padding: 0 40px;
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(10, 15, 30, 0.8);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  animation: ${slideDown} 0.5s ease both;

  @media (max-width: 768px) {
    padding: 0 20px;
  }
`;

const Logo = styled.a`
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 800;
  letter-spacing: -0.03em;
  background: linear-gradient(90deg, #3B82F6 0%, #F97316 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-decoration: none;
`;

const Links = styled.ul`
  list-style: none;
  display: flex;
  align-items: center;
  gap: 32px;

  @media (max-width: 640px) {
    display: none;
  }
`;

const NavLink = styled.a`
  font-size: 15px;
  font-weight: 500;
  color: var(--text-secondary);
  transition: color 200ms ease;
  text-decoration: none;

  &:hover {
    color: var(--text-primary);
  }
`;

const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
`;

const NavSkeleton = () => (
  <Nav>
    <SkeletonBase width="120px" height="28px" radius="6px" />
    <Links>
      <SkeletonBase width="72px" height="18px" radius="4px" />
      <SkeletonBase width="72px" height="18px" radius="4px" />
    </Links>
    <SkeletonBase width="120px" height="40px" radius="50px" />
  </Nav>
);

const Navbar = ({ navigation, loading }) => {
  if (loading) return <NavSkeleton />;

  return (
    <Nav>
      <Logo href="/">{navigation?.logo?.text || 'Grafterr'}</Logo>
      <Links>
        {navigation?.links?.map((link) => (
          <li key={link.id}>
            <NavLink href={link.href}>{link.label}</NavLink>
          </li>
        ))}
      </Links>
      <Right>
        <GradientButton href={navigation?.cta?.href || '#'}>
          {navigation?.cta?.label || 'Get Started'}
        </GradientButton>
      </Right>
    </Nav>
  );
};

export default Navbar;
