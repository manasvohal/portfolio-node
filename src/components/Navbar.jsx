import { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSun, faMoon, faBars, faTimes } from '@fortawesome/free-solid-svg-icons';

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: ${props => props.theme.background};
  box-shadow: ${props => props.theme.shadow};
  transition: all 0.3s ease;
`;

const Logo = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: ${props => props.theme.primary};
  transition: all 0.3s ease;
  cursor: pointer;
  
  &:hover {
    transform: scale(1.05);
  }
`;

const NavLinks = styled.ul`
  display: flex;
  gap: 2rem;
  
  @media screen and (max-width: 768px) {
    display: ${({ isOpen }) => (isOpen ? 'flex' : 'none')};
    flex-direction: column;
    position: absolute;
    top: 70px;
    left: 0;
    right: 0;
    background-color: ${props => props.theme.background};
    padding: 2rem;
    box-shadow: ${props => props.theme.shadow};
    z-index: 90;
  }
`;

const NavItem = styled.li`
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: -5px;
    width: 0;
    height: 2px;
    background-color: ${props => props.theme.primary};
    transition: width 0.3s ease;
  }
  
  &:hover::after, &.active::after {
    width: 100%;
  }
`;

const NavLink = styled.a`
  color: ${props => props.theme.text};
  font-weight: ${props => (props.active ? '600' : '400')};
  transition: all 0.3s ease;
  cursor: pointer;
  
  &:hover {
    color: ${props => props.theme.primary};
  }
`;

const ThemeToggle = styled.button`
  background: none;
  color: ${props => props.theme.text};
  font-size: 1.2rem;
  transition: all 0.3s ease;
  
  &:hover {
    color: ${props => props.theme.primary};
    transform: rotate(30deg);
  }
`;

const MenuButton = styled.button`
  display: none;
  background: none;
  color: ${props => props.theme.text};
  font-size: 1.5rem;
  transition: all 0.3s ease;
  
  @media screen and (max-width: 768px) {
    display: block;
  }
  
  &:hover {
    color: ${props => props.theme.primary};
  }
`;

const Navbar = ({ toggleTheme, theme, activeSection, scrollToSection }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };
  
  const handleNavClick = (sectionId) => {
    scrollToSection(sectionId);
    setIsOpen(false);
  };
  
  return (
    <Nav>
      <Logo onClick={() => handleNavClick('home')}>Manas Vohal</Logo>
      
      <MenuButton onClick={toggleMenu}>
        <FontAwesomeIcon icon={isOpen ? faTimes : faBars} />
      </MenuButton>
      
      <NavLinks isOpen={isOpen}>
        <NavItem className={activeSection === 'home' ? 'active' : ''}>
          <NavLink 
            onClick={() => handleNavClick('home')}
            active={activeSection === 'home'}
          >
            Home
          </NavLink>
        </NavItem>
        <NavItem className={activeSection === 'about' ? 'active' : ''}>
          <NavLink 
            onClick={() => handleNavClick('about')}
            active={activeSection === 'about'}
          >
            About
          </NavLink>
        </NavItem>
        <NavItem className={activeSection === 'experience' ? 'active' : ''}>
          <NavLink 
            onClick={() => handleNavClick('experience')}
            active={activeSection === 'experience'}
          >
            Experience
          </NavLink>
        </NavItem>
        <NavItem className={activeSection === 'projects' ? 'active' : ''}>
          <NavLink 
            onClick={() => handleNavClick('projects')}
            active={activeSection === 'projects'}
          >
            Projects
          </NavLink>
        </NavItem>
        <NavItem className={activeSection === 'skills' ? 'active' : ''}>
          <NavLink 
            onClick={() => handleNavClick('skills')}
            active={activeSection === 'skills'}
          >
            Skills
          </NavLink>
        </NavItem>
        <NavItem className={activeSection === 'contact' ? 'active' : ''}>
          <NavLink 
            onClick={() => handleNavClick('contact')}
            active={activeSection === 'contact'}
          >
            Contact
          </NavLink>
        </NavItem>
      </NavLinks>
      
      <ThemeToggle onClick={toggleTheme}>
        <FontAwesomeIcon icon={theme === 'light' ? faMoon : faSun} />
      </ThemeToggle>
    </Nav>
  );
};

export default Navbar; 