import { useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faJs, faReact, faHtml5, faCss3, faNode, faPython, faMobile, faChartBar } from '@fortawesome/free-brands-svg-icons';
import { faExternalLinkAlt, faStar, faCode, faDatabase, faServer, faLaptopCode, faLayerGroup } from '@fortawesome/free-solid-svg-icons';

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

const tiltHover = keyframes`
  0% {
    transform: perspective(1000px) rotateY(0deg) rotateX(0deg);
  }
  25% {
    transform: perspective(1000px) rotateY(2deg) rotateX(2deg);
  }
  75% {
    transform: perspective(1000px) rotateY(-2deg) rotateX(-2deg);
  }
  100% {
    transform: perspective(1000px) rotateY(0deg) rotateX(0deg);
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

const pulse = keyframes`
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
  100% {
    transform: scale(1);
  }
`;

const ProjectsContainer = styled.div`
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
  margin-bottom: 3rem;
  position: relative;
  display: inline-block;
  background: linear-gradient(to right, ${props => props.theme.primary}, #9c27b0);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  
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

const ProjectCategories = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 2.5rem;
  gap: 1rem;
  flex-wrap: wrap;
`;

const CategoryButton = styled.button`
  padding: 0.6rem 1.2rem;
  background: ${props => props.active ? 'linear-gradient(45deg, ' + props.theme.primary + ', #9c27b0)' : props.theme.card};
  color: ${props => props.active ? '#fff' : props.theme.text};
  border: none;
  border-radius: 25px;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: ${props => props.active ? '0 5px 15px rgba(156, 39, 176, 0.3)' : props.theme.shadow};
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 7px 20px rgba(0, 0, 0, 0.2);
    background: ${props => !props.active && 'linear-gradient(45deg, ' + props.theme.primary + '15, rgba(156, 39, 176, 0.15))'};
  }
  
  &:active {
    transform: translateY(-1px);
  }
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`;

const FeaturedProjectsSection = styled.div`
  margin-bottom: 3rem;
`;

const FeaturedProject = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  margin-bottom: 3rem;
  background: ${props => props.theme.card};
  border-radius: 10px;
  overflow: hidden;
  box-shadow: ${props => props.theme.shadow};
  animation: ${fadeIn} 0.5s ease-out;
  position: relative;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.15);
  }
  
  @media (min-width: 768px) {
    grid-template-columns: ${props => props.index % 2 === 0 ? '1.2fr 1fr' : '1fr 1.2fr'};
  }
`;

const FeaturedImageContainer = styled.div`
  position: relative;
  height: 250px;
  overflow: hidden;
  background: linear-gradient(45deg, ${props => props.theme.primary}33, rgba(156, 39, 176, 0.2));
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.9;
    transition: opacity 0.3s ease, transform 0.5s ease;
  }
  
  &:hover img {
    opacity: 1;
    transform: scale(1.05);
  }
  
  @media (min-width: 768px) {
    order: ${props => props.index % 2 === 0 ? 0 : 1};
    height: auto;
  }
`;

const FeaturedBadge = styled.div`
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  background: linear-gradient(45deg, ${props => props.theme.primary}, #9c27b0);
  color: white;
  padding: 0.3rem 0.6rem;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  z-index: 10;
  
  svg {
    color: #FFD700;
    font-size: 0.7rem;
  }
`;

const FeaturedContent = styled.div`
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  
  @media (min-width: 768px) {
    order: ${props => props.index % 2 === 0 ? 1 : 0};
  }
`;

const FeaturedTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 0.8rem;
  color: ${props => props.theme.primary};
`;

const FeaturedDescription = styled.p`
  margin-bottom: 1.2rem;
  line-height: 1.5;
  color: ${props => props.theme.text};
  font-size: 0.95rem;
`;

const ProjectCard = styled.div`
  background: ${props => props.theme.card};
  border-radius: 10px;
  overflow: hidden;
  box-shadow: ${props => props.theme.shadow};
  animation: ${fadeIn} 0.5s ease-out;
  animation-delay: ${props => props.index * 0.1}s;
  animation-fill-mode: both;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  height: 100%;
  display: flex;
  flex-direction: column;
  
  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  }
  
  &:hover .project-image img {
    transform: scale(1.05);
  }
`;

const ProjectImageContainer = styled.div`
  height: 180px;
  overflow: hidden;
  position: relative;
  background: linear-gradient(45deg, ${props => props.theme.primary}33, rgba(156, 39, 176, 0.2));
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(to bottom, transparent 50%, ${props => props.theme.card});
    z-index: 1;
  }
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
  }
`;

const ProjectContent = styled.div`
  padding: 1.5rem;
  flex: 1;
  display: flex;
  flex-direction: column;
`;

const ProjectTitle = styled.h3`
  font-size: 1.3rem;
  margin-bottom: 0.8rem;
  color: ${props => props.theme.text};
  
  &:hover {
    color: ${props => props.theme.primary};
  }
`;

const ProjectDescription = styled.p`
  margin-bottom: 1.5rem;
  line-height: 1.6;
  color: ${props => props.theme.secondary};
  font-size: 0.95rem;
  flex: 1;
`;

const TechStack = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-bottom: 1.5rem;
`;

const TechTag = styled.span`
  background: linear-gradient(45deg, ${props => props.theme.primary}15, rgba(156, 39, 176, 0.1));
  color: ${props => props.theme.primary};
  padding: 0.3rem 0.7rem;
  border-radius: 15px;
  font-size: 0.8rem;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  transition: all 0.3s ease;
  
  svg {
    font-size: 0.9rem;
  }
  
  &:hover {
    background: linear-gradient(45deg, ${props => props.theme.primary}, #9c27b0);
    color: white;
    transform: translateY(-2px);
  }
`;

const ProjectLinks = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: auto;
`;

const ProjectLink = styled.a`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: ${props => props.theme.primary};
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s ease;
  font-size: 0.9rem;
  
  svg {
    transition: transform 0.3s ease;
  }
  
  &:hover {
    color: #9c27b0;
    
    svg {
      transform: translateY(-3px);
    }
  }
`;

// Sample data - replace with your actual projects
const projectsData = [
  {
    id: 1,
    title: "Portfolio Website",
    description: "A responsive portfolio website built with React and styled-components to showcase my projects, skills, and experiences. Features a modern UI with smooth scrolling, theme switching, and responsive design.",
    image: "https://via.placeholder.com/600x400",
    technologies: [
      { name: "React", icon: faReact },
      { name: "JavaScript", icon: faJs },
      { name: "CSS", icon: faCss3 },
      { name: "HTML", icon: faHtml5 }
    ],
    github: "https://github.com/manasvohal/CSPortfolio",
    demo: "https://manasvohal-portfolio.netlify.app",
    featured: true,
    category: "web"
  },
  {
    id: 2,
    title: "RUNS iOS App",
    description: "Designed and developed 'Runs,' an iOS application using Swift, enabling users to post and join group activities at 100+ gyms or parks. Integrated location-based services to find and join 20+ activities daily.",
    image: "https://via.placeholder.com/600x400",
    technologies: [
      { name: "Swift", icon: faCode },
      { name: "Firebase", icon: faDatabase },
      { name: "UIKit", icon: faMobile },
      { name: "MapKit", icon: faLaptopCode }
    ],
    github: "https://github.com/manasvohal/RUNS-iOS",
    demo: null,
    featured: true,
    category: "mobile"
  },
  {
    id: 3,
    title: "Snake Extreme",
    description: "Created a Python-based game, Extreme Snake, utilizing Pygame. Achieved 30% more challenging gameplay compared to the classic Snake game by incorporating advanced difficulty levels, custom collision detection, and randomized obstacle generation.",
    image: "https://via.placeholder.com/600x400",
    technologies: [
      { name: "Python", icon: faPython },
      { name: "PyGame", icon: faCode },
      { name: "Git", icon: faCode }
    ],
    github: "https://github.com/manasvohal/snake-extreme",
    demo: null,
    featured: false,
    category: "game"
  },
  {
    id: 4,
    title: "Consumer Sentiment Analysis",
    description: "Performed sentiment analysis on consumer reviews using Python, identifying key areas for product improvement. Built data visualizations that reduced reporting time by 40% and enhanced strategic brand decisions.",
    image: "https://via.placeholder.com/600x400",
    technologies: [
      { name: "Python", icon: faPython },
      { name: "pandas", icon: faDatabase },
      { name: "Data Viz", icon: faChartBar },
      { name: "NLP", icon: faCode }
    ],
    github: "https://github.com/manasvohal/sentiment-analysis",
    demo: null,
    featured: false,
    category: "data"
  },
  {
    id: 5,
    title: "Blockchain Security Analysis",
    description: "Analyzed smart contracts in multiple blockchains for vulnerabilities related to over 30+ identified risks. Created 20+ detailed visualizations to identify prevalent vulnerabilities and their associations.",
    image: "https://via.placeholder.com/600x400",
    technologies: [
      { name: "Blockchain", icon: faCode },
      { name: "Excel", icon: faDatabase },
      { name: "Tableau", icon: faChartBar },
      { name: "Security", icon: faLayerGroup }
    ],
    github: "https://github.com/manasvohal/blockchain-security",
    demo: null,
    featured: false,
    category: "security"
  }
];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  
  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'web', name: 'Web Development' },
    { id: 'data', name: 'Data Science' },
    { id: 'featured', name: 'Featured' }
  ];
  
  const featuredProjects = projectsData.filter(project => project.featured);
  
  const filteredProjects = projectsData.filter(project => {
    if (activeCategory === 'all') return true;
    if (activeCategory === 'featured') return project.featured;
    return project.category === activeCategory;
  }).filter(project => !project.featured || activeCategory === 'featured');
  
  return (
    <ProjectsContainer>
      <SectionTitle>My Projects</SectionTitle>
      
      <ProjectCategories>
        {categories.map(category => (
          <CategoryButton 
            key={category.id}
            active={activeCategory === category.id}
            onClick={() => setActiveCategory(category.id)}
          >
            {category.name}
          </CategoryButton>
        ))}
      </ProjectCategories>
      
      {activeCategory !== 'featured' && (
        <FeaturedProjectsSection>
          {featuredProjects.map((project, index) => (
            <FeaturedProject key={project.id} index={index}>
              <FeaturedBadge>
                <FontAwesomeIcon icon={faStar} />
                Featured Project
              </FeaturedBadge>
              <FeaturedImageContainer index={index}>
                <img src={project.image} alt={project.title} />
              </FeaturedImageContainer>
              <FeaturedContent index={index}>
                <FeaturedTitle>{project.title}</FeaturedTitle>
                <FeaturedDescription>{project.description}</FeaturedDescription>
                <TechStack>
                  {project.technologies.map((tech, idx) => (
                    <TechTag key={idx}>
                      <FontAwesomeIcon icon={tech.icon} />
                      {tech.name}
                    </TechTag>
                  ))}
                </TechStack>
                <ProjectLinks>
                  <ProjectLink href={project.github} target="_blank" rel="noopener noreferrer">
                    <FontAwesomeIcon icon={faGithub} />
                    View Code
                  </ProjectLink>
                  {project.demo && (
                    <ProjectLink href={project.demo} target="_blank" rel="noopener noreferrer">
                      <FontAwesomeIcon icon={faExternalLinkAlt} />
                      Live Demo
                    </ProjectLink>
                  )}
                </ProjectLinks>
              </FeaturedContent>
            </FeaturedProject>
          ))}
        </FeaturedProjectsSection>
      )}
      
      <ProjectsGrid>
        {filteredProjects.map((project, index) => (
          <ProjectCard key={project.id} index={index}>
            <ProjectImageContainer className="project-image">
              <img src={project.image} alt={project.title} />
            </ProjectImageContainer>
            <ProjectContent>
              <ProjectTitle>{project.title}</ProjectTitle>
              <ProjectDescription>{project.description}</ProjectDescription>
              <TechStack>
                {project.technologies.map((tech, idx) => (
                  <TechTag key={idx}>
                    <FontAwesomeIcon icon={tech.icon} />
                    {tech.name}
                  </TechTag>
                ))}
              </TechStack>
              <ProjectLinks>
                <ProjectLink href={project.github} target="_blank" rel="noopener noreferrer">
                  <FontAwesomeIcon icon={faGithub} />
                  GitHub
                </ProjectLink>
                {project.demo && (
                  <ProjectLink href={project.demo} target="_blank" rel="noopener noreferrer">
                    <FontAwesomeIcon icon={faExternalLinkAlt} />
                    Demo
                  </ProjectLink>
                )}
              </ProjectLinks>
            </ProjectContent>
          </ProjectCard>
        ))}
      </ProjectsGrid>
    </ProjectsContainer>
  );
};

export default Projects; 