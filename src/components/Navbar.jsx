import { useState } from 'react';
import styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope, faBars, faTimes } from '@fortawesome/free-solid-svg-icons';
import Container from './ui/Container';
import ExternalLink from './ui/ExternalLink';
import { bp } from '../theme';
import { profile } from '../data/profile';

const sections = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
];

const Nav = styled.header`
  position: fixed; top: 0; left: 0; right: 0; z-index: 50;
  background: rgba(248, 245, 239, 0.88);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--border);
`;

const NavInner = styled(Container)`
  display: flex; align-items: center; justify-content: space-between;
  min-height: 54px;
  padding-top: var(--space-2);
  padding-bottom: var(--space-2);
`;

const NavLogo = styled.a`
  font-family: var(--mono);
  font-size: var(--fs-sm);
  font-weight: var(--fw-semibold);
  color: var(--accent);
  letter-spacing: 0.01em;
`;

const NavRight = styled.div`
  display: flex; align-items: center; gap: 1.75rem;
`;

const NavLinks = styled.nav`
  display: flex; gap: 2rem;
  @media (max-width: ${bp.mobile}) { display: none; }
`;

const NavLink = styled.a`
  font-size: var(--fs-sm);
  font-weight: var(--fw-medium);
  color: var(--text-2);
  letter-spacing: 0.005em;
  transition: color 150ms;
  &:hover { color: var(--text); }
`;

const NavIcons = styled.div`display: flex; gap: 0.25rem; align-items: center;`;

const NavIcon = styled.a`
  color: var(--text-3);
  font-size: 0.9375rem;
  display: flex; align-items: center; justify-content: center;
  min-width: 44px; min-height: 44px;
  transition: color 150ms;
  &:hover { color: var(--accent); }
`;

const MenuToggle = styled.button`
  display: none;
  align-items: center; justify-content: center;
  min-width: 44px; min-height: 44px;
  color: var(--text);
  font-size: 1.0625rem;
  @media (max-width: ${bp.mobile}) { display: flex; }
`;

const MobileMenu = styled.nav`
  display: ${({ $open }) => ($open ? 'flex' : 'none')};
  flex-direction: column;
  padding: var(--space-2) 1.25rem var(--space-5);
  border-top: 1px solid var(--border);
  background: var(--bg);

  @media (min-width: calc(${bp.mobile} + 1px)) {
    display: none;
  }
`;

const MobileLink = styled.a`
  font-size: var(--fs-base);
  font-weight: var(--fw-medium);
  color: var(--text-2);
  padding: var(--space-3) 0;
  min-height: 44px;
  display: flex; align-items: center;
  border-bottom: 1px solid var(--border);
  &:last-child { border-bottom: none; }
  &:hover { color: var(--text); }
`;

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <Nav>
      <NavInner>
        <NavLogo href="#">mv.</NavLogo>
        <NavRight>
          <NavLinks aria-label="Section navigation">
            {sections.map((s) => (
              <NavLink key={s.id} href={`#${s.id}`}>{s.label}</NavLink>
            ))}
          </NavLinks>
          <NavIcons>
            <NavIcon as={ExternalLink} href={profile.github} title="GitHub">
              <FontAwesomeIcon icon={faGithub} />
            </NavIcon>
            <NavIcon as={ExternalLink} href={profile.linkedin} title="LinkedIn">
              <FontAwesomeIcon icon={faLinkedin} />
            </NavIcon>
            <NavIcon href={`mailto:${profile.email}`} title="Email">
              <FontAwesomeIcon icon={faEnvelope} />
            </NavIcon>
          </NavIcons>
          <MenuToggle
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            <FontAwesomeIcon icon={open ? faTimes : faBars} />
          </MenuToggle>
        </NavRight>
      </NavInner>
      <MobileMenu id="mobile-menu" $open={open} aria-label="Section navigation">
        {sections.map((s) => (
          <MobileLink key={s.id} href={`#${s.id}`} onClick={() => setOpen(false)}>
            {s.label}
          </MobileLink>
        ))}
      </MobileMenu>
    </Nav>
  );
}
