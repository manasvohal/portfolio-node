import { useEffect, useRef } from 'react';
import styled, { keyframes } from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowDown } from '@fortawesome/free-solid-svg-icons';

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const bounce = keyframes`
  0%, 20%, 50%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-10px);
  }
  60% {
    transform: translateY(-5px);
  }
`;

const gradient = keyframes`
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
`;

const float = keyframes`
  0% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
  100% {
    transform: translateY(0px);
  }
`;

const HomeContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 2rem;
  position: relative;
`;

const HeroSection = styled.div`
  max-width: 1200px;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  animation: ${fadeIn} 1s ease-out;

  @media (min-width: 768px) {
    flex-direction: row;
    text-align: left;
    gap: 3rem;
  }
`;

const HeroContent = styled.div`
  max-width: 600px;
`;

const ProfileImageContainer = styled.div`
  width: 250px;
  height: 250px;
  border-radius: 50%;
  overflow: hidden;
  border: 5px solid transparent;
  background: linear-gradient(45deg, ${props => props.theme.primary}, #9c27b0, #2196f3);
  background-size: 200% 200%;
  animation: ${gradient} 5s ease infinite, ${float} 6s ease-in-out infinite;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
  margin-bottom: 2rem;
  
  @media (min-width: 768px) {
    margin-bottom: 0;
  }
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const Greeting = styled.p`
  font-size: 1.25rem;
  color: ${props => props.theme.primary};
  margin-bottom: 1rem;
  font-weight: 500;
`;

const NameContainer = styled.div`
  position: relative;
  margin-bottom: 1.5rem;
`;

const Name = styled.h1`
  font-size: clamp(2.5rem, 8vw, 4.5rem);
  font-weight: 800;
  background: linear-gradient(to right, ${props => props.theme.primary}, #9c27b0, #2196f3);
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  letter-spacing: -0.5px;
  line-height: 1.1;
  position: relative;
  animation: ${gradient} 5s ease infinite;
  
  &::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: 5px;
    height: 10px;
    width: 100%;
    background: linear-gradient(45deg, ${props => props.theme.primary}33, #9c27b033);
    z-index: -1;
    transform: skewX(-15deg);
  }
`;

const Title = styled.h2`
  font-size: 1.5rem;
  background: linear-gradient(to right, ${props => props.theme.secondary}, #673ab7);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
`;

const Description = styled.p`
  font-size: 1.1rem;
  line-height: 1.6;
  margin-bottom: 2rem;
  color: ${props => props.theme.text};
  text-shadow: 0 1px 1px rgba(0,0,0,0.1);
`;

const ScrollIndicator = styled.div`
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  color: ${props => props.theme.secondary};
  font-size: 0.85rem;
  cursor: pointer;
  
  &:hover {
    color: ${props => props.theme.primary};
  }

  svg {
    animation: ${bounce} 2s infinite;
  }
`;

const HomePage = () => {
  const nameRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (nameRef.current) {
        const { left, top, width, height } = nameRef.current.getBoundingClientRect();
        const x = (e.clientX - left) / width - 0.5;
        const y = (e.clientY - top) / height - 0.5;
        
        nameRef.current.style.transform = `perspective(1000px) rotateY(${x * 5}deg) rotateX(${y * -5}deg)`;
      }
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const scrollToAbout = () => {
    document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
  };
  
  return (
    <HomeContainer>
      <HeroSection>
        <ProfileImageContainer>
          <img src="/manas-photo.jpg" alt="Manas Vohal" />
        </ProfileImageContainer>
        <HeroContent>
          <Greeting>Hello, I'm</Greeting>
          <NameContainer ref={nameRef}>
            <Name>Manas Vohal</Name>
          </NameContainer>
          <Title>Computer Science & Data Science Student</Title>
          <Description>
            I'm passionate about software development, data science, and solving
            complex problems with elegant solutions. Welcome to my portfolio!
          </Description>
        </HeroContent>
      </HeroSection>
      
      <ScrollIndicator onClick={scrollToAbout}>
        <p>Scroll Down</p>
        <FontAwesomeIcon icon={faArrowDown} />
      </ScrollIndicator>
    </HomeContainer>
  );
};

export default HomePage; 