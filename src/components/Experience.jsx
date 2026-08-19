import { useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBriefcase, faCalendarAlt, faMapMarkerAlt, faCode, faServer, faDatabase, faLaptopCode, faChartBar } from '@fortawesome/free-solid-svg-icons';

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

const slideIn = keyframes`
  from {
    transform: translateX(-30px);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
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
    box-shadow: 0 0 0 0 rgba(61, 90, 254, 0.4);
  }
  70% {
    box-shadow: 0 0 0 10px rgba(61, 90, 254, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(61, 90, 254, 0);
  }
`;

const ExperienceContainer = styled.div`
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

const TimelineContainer = styled.div`
  position: relative;
  margin-top: 2rem;
  
  &::before {
    content: '';
    position: absolute;
    left: 50%;
    top: 0;
    transform: translateX(-50%);
    width: 4px;
    height: 100%;
    background: linear-gradient(to bottom, ${props => props.theme.primary}, #9c27b0);
    
    @media (max-width: 768px) {
      left: 20px;
    }
  }
  
  @media (max-width: 768px) {
    margin-left: 20px;
  }
`;

const TimelineItem = styled.div`
  margin-bottom: 3rem;
  position: relative;
  width: 100%;
  display: flex;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
  
  &:nth-child(odd) {
    justify-content: flex-start;
    
    @media (min-width: 769px) {
      .timeline-content {
        margin-left: 2rem;
        text-align: left;
      }
    }
  }
  
  &:nth-child(even) {
    justify-content: flex-end;
    
    @media (min-width: 769px) {
      .timeline-content {
        margin-right: 2rem;
        text-align: right;
        
        .responsibility-item {
          flex-direction: row-reverse;
          
          &::before {
            left: auto;
            right: -1.5rem;
          }
        }
      }
    }
  }
`;

const TimelineContent = styled.div`
  width: calc(50% - 4rem);
  background: ${props => props.theme.card};
  border-radius: 10px;
  padding: 1.5rem;
  box-shadow: ${props => props.theme.shadow};
  position: relative;
  animation: ${fadeIn} 0.5s ease-out;
  
  @media (max-width: 768px) {
    width: calc(100% - 60px);
  }
  
  &::after {
    content: '';
    position: absolute;
    width: 20px;
    height: 20px;
    top: 20px;
    border-radius: 50%;
    background: linear-gradient(45deg, ${props => props.theme.primary}, #9c27b0);
    box-shadow: 0 0 0 4px rgba(61, 90, 254, 0.2);
    animation: ${pulse} 2s infinite;
    
    @media (min-width: 769px) {
      ${props => props.isLeft ? 'right: -10px;' : 'left: -10px;'}
    }
    
    @media (max-width: 768px) {
      left: -50px;
    }
  }
  
  &:hover {
    transform: translateY(-5px);
    transition: transform 0.3s ease;
  }
`;

const JobTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
  color: ${props => props.theme.primary};
`;

const Company = styled.h4`
  font-size: 1.2rem;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  svg {
    color: ${props => props.theme.primary};
  }
`;

const JobMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
  color: ${props => props.theme.secondary};
  font-size: 0.95rem;
`;

const MetaItem = styled.span`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  svg {
    color: ${props => props.theme.primary};
  }
`;

const ResponsibilitiesList = styled.ul`
  list-style-type: none;
  padding: 0;
`;

const ResponsibilityItem = styled.li`
  position: relative;
  padding-left: 1.5rem;
  margin-bottom: 1rem;
  line-height: 1.6;
  display: flex;
  animation: ${slideIn} 0.5s ease-out;
  animation-delay: ${props => props.index * 0.1}s;
  animation-fill-mode: both;
  
  &::before {
    content: '▹';
    position: absolute;
    left: 0;
    color: ${props => props.theme.primary};
  }
`;

const TechTagsContainer = styled.div`
  margin-top: 1.5rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

const TechTag = styled.span`
  display: inline-block;
  padding: 0.3rem 0.8rem;
  background: linear-gradient(45deg, ${props => props.theme.primary}20, rgba(156, 39, 176, 0.2));
  color: ${props => props.theme.primary};
  border-radius: 20px;
  font-size: 0.85rem;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  svg {
    font-size: 0.9rem;
  }
  
  &:hover {
    background: linear-gradient(45deg, ${props => props.theme.primary}, #9c27b0);
    color: white;
    transform: translateY(-3px);
  }
`;

// Example job data (replace with your actual experience)
const jobs = [
  {
    id: 1,
    title: 'Management Information Systems Intern',
    company: 'Penske Truck Leasing',
    location: 'Reading, PA',
    period: 'May 2025 - Aug. 2025',
    responsibilities: [
      "Selected for a MIS internship program focused on full-stack development within enterprise logistics systems",
      "Will collaborate with software engineering teams to design and enhance internal tools using Java and Angular",
      "Gain experience in enterprise-level software development and logistics management systems",
      "Participate in agile development processes and contribute to team projects"
    ],
    technologies: [
      { name: 'Java', icon: faCode },
      { name: 'Angular', icon: faCode },
      { name: 'Enterprise Systems', icon: faServer },
      { name: 'Full Stack', icon: faLaptopCode }
    ]
  },
  {
    id: 2,
    title: 'Consumer Insights Data Analytics Externship',
    company: 'Beats by Dre/Extern',
    location: 'Remote',
    period: 'Sep. 2024 - Oct. 2024',
    responsibilities: [
      "Performed sentiment analysis on 1,000+ consumer reviews using Python, identifying key areas for product improvement",
      "Conducted exploratory data analysis (EDA) on large datasets, uncovering trends that informed strategic decisions and improving consumer sentiment by 10 percent",
      "Applied EDA techniques to uncover underlying patterns and trends in large datasets",
      "Analyzed datasets with over 1 million rows, identifying 5+ key trends that directly influenced business strategy",
      "Developed data visualizations that enhanced strategic brand decisions by reducing reporting time by 40%"
    ],
    technologies: [
      { name: 'Python', icon: faCode },
      { name: 'Data Analysis', icon: faDatabase },
      { name: 'Sentiment Analysis', icon: faChartBar },
      { name: 'Data Visualization', icon: faLaptopCode }
    ]
  },
  {
    id: 3,
    title: 'Web3 Security Data Analytics Externship',
    company: 'Webacy/Extern',
    location: 'Remote',
    period: 'Aug. 2024 - Sep. 2024',
    responsibilities: [
      "Analyzed more than ten intelligent contracts in Ethereum, Arbitrum, Optimism, and Polygon for vulnerabilities related to over 30+ identified risks",
      "Documented honeypots, reentrancy, and centralization vulnerabilities, compiling over 50 sources in thorough documentation",
      "Conducted peer validation, ensuring data set accuracy with a 99% validation success rate",
      "Performed frequency and correlation analysis on 500+ risk tags to identify the most prevalent vulnerabilities and their associations",
      "Demonstrated proficiency in Excel and Tableau, performing complex data analysis and creating 20+ detailed visualizations"
    ],
    technologies: [
      { name: 'Blockchain', icon: faCode },
      { name: 'Excel', icon: faDatabase },
      { name: 'Tableau', icon: faChartBar },
      { name: 'Security Analysis', icon: faLaptopCode }
    ]
  }
];

const Experience = () => {
  return (
    <ExperienceContainer>
      <SectionTitle>My Experience</SectionTitle>
      
      <TimelineContainer>
        {jobs.map((job, index) => (
          <TimelineItem key={job.id}>
            <TimelineContent className="timeline-content" isLeft={index % 2 === 0}>
              <JobTitle>{job.title}</JobTitle>
              <Company>
                <FontAwesomeIcon icon={faBriefcase} />
                {job.company}
              </Company>
              
              <JobMeta>
                <MetaItem>
                  <FontAwesomeIcon icon={faCalendarAlt} />
                  {job.period}
                </MetaItem>
                <MetaItem>
                  <FontAwesomeIcon icon={faMapMarkerAlt} />
                  {job.location}
                </MetaItem>
              </JobMeta>
              
              <ResponsibilitiesList>
                {job.responsibilities.map((item, idx) => (
                  <ResponsibilityItem key={idx} index={idx} className="responsibility-item">
                    {item}
                  </ResponsibilityItem>
                ))}
              </ResponsibilitiesList>
              
              <TechTagsContainer>
                {job.technologies.map((tech, idx) => (
                  <TechTag key={idx}>
                    <FontAwesomeIcon icon={tech.icon} />
                    {tech.name}
                  </TechTag>
                ))}
              </TechTagsContainer>
            </TimelineContent>
          </TimelineItem>
        ))}
      </TimelineContainer>
    </ExperienceContainer>
  );
};

export default Experience; 