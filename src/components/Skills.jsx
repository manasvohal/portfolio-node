import React from 'react';
import styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faJava, 
  faPython, 
  faJs, 
  faHtml5, 
  faCss3, 
  faReact, 
  faAngular, 
  faNodeJs, 
  faGithub, 
  faGitAlt, 
  faDocker 
} from '@fortawesome/free-brands-svg-icons';
import { 
  faDatabase, 
  faCode, 
  faChartBar, 
  faServer, 
  faLeaf, 
  faBrain, 
  faTable, 
  faFileExcel 
} from '@fortawesome/free-solid-svg-icons';

// Skills data with icons
const skillsData = [
  {
    category: "Programming Languages",
    skills: [
      { name: "Java", icon: faJava, level: 90 },
      { name: "Python", icon: faPython, level: 85 },
      { name: "JavaScript", icon: faJs, level: 80 },
      { name: "HTML", icon: faHtml5, level: 90 },
      { name: "CSS", icon: faCss3, level: 85 },
      { name: "SQL", icon: faDatabase, level: 80 },
      { name: "C/C++", icon: faCode, level: 75 },
      { name: "R", icon: faChartBar, level: 70 }
    ]
  },
  {
    category: "Frameworks & Libraries",
    skills: [
      { name: "React", icon: faReact, level: 80 },
      { name: "Angular", icon: faAngular, level: 75 },
      { name: "Node.js", icon: faNodeJs, level: 75 },
      { name: "Express", icon: faServer, level: 70 },
      { name: "pandas", icon: faDatabase, level: 85 },
      { name: "NumPy", icon: faCode, level: 80 },
      { name: "Spring Boot", icon: faLeaf, level: 75 },
      { name: "Git", icon: faGitAlt, level: 85 }
    ]
  },
  {
    category: "Tools & Technologies",
    skills: [
      { name: "Machine Learning", icon: faBrain, level: 75 },
      { name: "Data Visualization", icon: faChartBar, level: 85 },
      { name: "Firebase", icon: faDatabase, level: 70 },
      { name: "Docker", icon: faDocker, level: 65 },
      { name: "Tableau", icon: faTable, level: 80 },
      { name: "Excel", icon: faFileExcel, level: 90 },
      { name: "VS Code", icon: faCode, level: 90 },
      { name: "GitHub", icon: faGithub, level: 85 }
    ]
  }
]; 

const SkillsContainer = styled.section`
  padding: 5rem 2rem;
  background: ${({ theme }) => theme.background};
  color: ${({ theme }) => theme.text};
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 3rem;
  color: ${({ theme }) => theme.primary};
  position: relative;
  
  &:after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 80px;
    height: 4px;
    background: linear-gradient(90deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.secondary});
    border-radius: 2px;
  }
`;

const CategoryContainer = styled.div`
  margin-bottom: 4rem;
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const CategoryTitle = styled.h3`
  font-size: 1.8rem;
  margin-bottom: 2rem;
  color: ${({ theme }) => theme.primary};
  text-align: center;
`;

const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 1.5rem;
  }
`;

const SkillCard = styled.div`
  background: ${({ theme }) => theme.cardBackground};
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.15);
  }
`;

const IconWrapper = styled.div`
  font-size: 2.5rem;
  margin-bottom: 1rem;
  color: ${({ theme }) => theme.primary};
`;

const SkillName = styled.h4`
  font-size: 1.2rem;
  margin-bottom: 1rem;
  text-align: center;
`;

const ProgressBarContainer = styled.div`
  width: 100%;
  height: 8px;
  background: ${({ theme }) => theme.progressBackground};
  border-radius: 4px;
  overflow: hidden;
  margin-top: auto;
`;

const ProgressBar = styled.div`
  height: 100%;
  width: ${props => props.width}%;
  background: linear-gradient(90deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.secondary});
  border-radius: 4px;
`;

const Skills = () => {
  return (
    <SkillsContainer id="skills">
      <SectionTitle>My Skills</SectionTitle>
      
      {skillsData.map((category, index) => (
        <CategoryContainer key={index}>
          <CategoryTitle>{category.category}</CategoryTitle>
          <SkillsGrid>
            {category.skills.map((skill, skillIndex) => (
              <SkillCard key={skillIndex}>
                <IconWrapper>
                  <FontAwesomeIcon icon={skill.icon} />
                </IconWrapper>
                <SkillName>{skill.name}</SkillName>
                <ProgressBarContainer>
                  <ProgressBar width={skill.level} />
                </ProgressBarContainer>
              </SkillCard>
            ))}
          </SkillsGrid>
        </CategoryContainer>
      ))}
    </SkillsContainer>
  );
};

export default Skills; 