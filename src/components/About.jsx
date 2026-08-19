import { useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGraduationCap, faCode, faDatabase, faServer, faMobile, faChartBar, faCloud } from '@fortawesome/free-solid-svg-icons';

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

const AboutContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 4rem 2rem;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 2rem;
  position: relative;
  display: inline-block;
  
  &::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: -10px;
    width: 100%;
    height: 5px;
    background: linear-gradient(45deg, ${props => props.theme.primary}, #9c27b0);
    border-radius: 10px;
  }
`;

const AboutContent = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;
  
  @media (min-width: 768px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const ProfileContent = styled.div`
  animation: ${fadeIn} 1s ease-out;
`;

const ProfileImage = styled.div`
  width: 250px;
  height: 250px;
  border-radius: 50%;
  overflow: hidden;
  border: 5px solid ${props => props.theme.background};
  box-shadow: ${props => props.theme.shadow};
  margin-bottom: 2rem;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const Bio = styled.p`
  font-size: 1.1rem;
  line-height: 1.8;
  margin-bottom: 1.5rem;
`;

const EducationSection = styled.div`
  animation: ${fadeIn} 1s ease-out 0.2s forwards;
  opacity: 0;
`;

const School = styled.div`
  margin-bottom: 2rem;
  padding: 1.5rem;
  border-radius: 10px;
  background-color: ${props => props.theme.card};
  box-shadow: ${props => props.theme.shadow};
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 15px rgba(0, 0, 0, 0.1);
  }
`;

const SchoolHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
  
  svg {
    color: ${props => props.theme.primary};
    font-size: 1.5rem;
  }
`;

const SchoolName = styled.h3`
  font-size: 1.3rem;
  font-weight: 600;
`;

const Degree = styled.h4`
  font-size: 1.1rem;
  color: ${props => props.theme.secondary};
  margin-bottom: 0.5rem;
`;

const Years = styled.span`
  display: inline-block;
  padding: 0.3rem 0.8rem;
  background-color: ${props => props.theme.primary}20;
  color: ${props => props.theme.primary};
  border-radius: 20px;
  font-size: 0.9rem;
  margin-bottom: 1rem;
`;

const SkillsSection = styled.div`
  margin-top: 3rem;
  animation: ${fadeIn} 1s ease-out 0.4s forwards;
  opacity: 0;
`;

const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 1.5rem;
`;

const SkillCard = styled.div`
  padding: 1.2rem;
  text-align: center;
  border-radius: 10px;
  background-color: ${props => props.theme.card};
  box-shadow: ${props => props.theme.shadow};
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    background-color: ${props => props.theme.primary};
    color: white;
    
    svg {
      color: white;
    }
  }
  
  svg {
    font-size: 2rem;
    color: ${props => props.theme.primary};
    margin-bottom: 1rem;
    transition: all 0.3s ease;
  }
`;

const SkillName = styled.h4`
  font-size: 1rem;
`;

const About = () => {
  return (
    <AboutContainer>
      <SectionTitle>About Me</SectionTitle>
      
      <AboutContent>
        <ProfileContent>
          <ProfileImage>
            <img src="https://via.placeholder.com/250x250" alt="Manas Vohal" />
          </ProfileImage>
          
          <Bio>
            I am a Computer Science and Data Science double major student at Rutgers University - Honors College, passionate about 
            software development, data analysis, and solving complex problems with elegant solutions. My technical background spans 
            multiple languages and frameworks, with experience in both frontend and backend development.
          </Bio>
          
          <Bio>
            When I'm not coding, you can find me participating in hackathons, analyzing data, and exploring new technologies 
            in the fields of machine learning and data science.
          </Bio>
        </ProfileContent>
        
        <EducationSection>
          <School>
            <SchoolHeader>
              <FontAwesomeIcon icon={faGraduationCap} />
              <SchoolName>Rutgers University - Honors College</SchoolName>
            </SchoolHeader>
            <Degree>B.S. in Computer Science and Data Science (Double Major)</Degree>
            <Years>2023 - 2027</Years>
            <p>
              Relevant coursework: Data Structures and Algorithms, Object-Oriented Programming, 
              Database Systems, Web Development, Machine Learning, Statistical Data Analysis, 
              Big Data Technologies, Artificial Intelligence
            </p>
          </School>
        </EducationSection>
      </AboutContent>
      
      <SkillsSection>
        <SectionTitle>Skills</SectionTitle>
        <SkillsGrid>
          <SkillCard>
            <FontAwesomeIcon icon={faCode} />
            <SkillName>Java</SkillName>
          </SkillCard>
          <SkillCard>
            <FontAwesomeIcon icon={faCode} />
            <SkillName>Python</SkillName>
          </SkillCard>
          <SkillCard>
            <FontAwesomeIcon icon={faCode} />
            <SkillName>JavaScript</SkillName>
          </SkillCard>
          <SkillCard>
            <FontAwesomeIcon icon={faCode} />
            <SkillName>HTML/CSS</SkillName>
          </SkillCard>
          <SkillCard>
            <FontAwesomeIcon icon={faCode} />
            <SkillName>SQL</SkillName>
          </SkillCard>
          <SkillCard>
            <FontAwesomeIcon icon={faCode} />
            <SkillName>C/C++</SkillName>
          </SkillCard>
          <SkillCard>
            <FontAwesomeIcon icon={faCode} />
            <SkillName>R</SkillName>
          </SkillCard>
          <SkillCard>
            <FontAwesomeIcon icon={faCode} />
            <SkillName>Angular</SkillName>
          </SkillCard>
          <SkillCard>
            <FontAwesomeIcon icon={faServer} />
            <SkillName>React</SkillName>
          </SkillCard>
          <SkillCard>
            <FontAwesomeIcon icon={faServer} />
            <SkillName>Node.js</SkillName>
          </SkillCard>
          <SkillCard>
            <FontAwesomeIcon icon={faDatabase} />
            <SkillName>pandas</SkillName>
          </SkillCard>
          <SkillCard>
            <FontAwesomeIcon icon={faDatabase} />
            <SkillName>NumPy</SkillName>
          </SkillCard>
          <SkillCard>
            <FontAwesomeIcon icon={faChartBar} />
            <SkillName>Data Analysis</SkillName>
          </SkillCard>
          <SkillCard>
            <FontAwesomeIcon icon={faCloud} />
            <SkillName>Machine Learning</SkillName>
          </SkillCard>
        </SkillsGrid>
      </SkillsSection>
    </AboutContainer>
  );
};

export default About; 