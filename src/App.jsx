import React, { useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope, faCheck, faCopy } from '@fortawesome/free-solid-svg-icons';

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
const T = {
  bg:           '#f8f5ef',
  surface:      '#ffffff',
  surfaceAlt:   '#f2efe8',
  border:       '#e4dfd6',
  borderStrong: 'rgba(139, 38, 53, 0.26)',
  text:         '#1c1917',
  text2:        '#6b6762',
  text3:        '#a5a19b',
  accent:       '#8b2635',
  accentBg:     'rgba(139, 38, 53, 0.07)',
};

const DISPLAY = "'Fraunces', Georgia, serif";
const SANS    = "'Instrument Sans', system-ui, -apple-system, sans-serif";
const MONO    = "'JetBrains Mono', monospace";

// ─── ANIMATIONS ───────────────────────────────────────────────────────────────
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: translateY(0); }
`;

// ─── LAYOUT ───────────────────────────────────────────────────────────────────
const Page = styled.div`min-height: 100vh;`;

const Container = styled.div`
  max-width: 880px;
  margin: 0 auto;
  padding: 0 2rem;
  @media (max-width: 640px) { padding: 0 1.25rem; }
`;

// ─── NAVIGATION ───────────────────────────────────────────────────────────────
const Nav = styled.header`
  position: fixed; top: 0; left: 0; right: 0; z-index: 50;
  background: rgba(248, 245, 239, 0.88);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid ${T.border};
`;

const NavInner = styled.div`
  max-width: 880px; margin: 0 auto; padding: 0 2rem;
  height: 54px;
  display: flex; align-items: center; justify-content: space-between;
  @media (max-width: 640px) { padding: 0 1.25rem; }
`;

const NavLogo = styled.a`
  font-family: ${MONO};
  font-size: 0.875rem;
  font-weight: 600;
  color: ${T.accent};
  letter-spacing: 0.01em;
`;

const NavLinks = styled.nav`
  display: flex; gap: 2rem;
  @media (max-width: 560px) { display: none; }
`;

const NavLink = styled.a`
  font-size: 0.8125rem;
  font-weight: 500;
  color: ${T.text2};
  letter-spacing: 0.005em;
  transition: color 0.15s;
  &:hover { color: ${T.text}; }
`;

const NavIcons = styled.div`display: flex; gap: 1rem; align-items: center;`;

const NavIcon = styled.a`
  color: ${T.text3};
  font-size: 0.9375rem;
  display: flex;
  transition: color 0.15s;
  &:hover { color: ${T.accent}; }
`;

// ─── HERO ─────────────────────────────────────────────────────────────────────
const HeroSection = styled.section`
  padding: 6.5rem 0 3.75rem;
  animation: ${fadeUp} 0.55s ease both;
  @media (max-width: 640px) { padding: 5.5rem 0 2.75rem; }
`;

const StatusBadge = styled.div`
  display: inline-flex; align-items: center; gap: 0.5rem;
  font-family: ${MONO};
  font-size: 0.7rem;
  font-weight: 500;
  color: ${T.accent};
  background: ${T.accentBg};
  border: 1px solid rgba(139, 38, 53, 0.16);
  padding: 0.275rem 0.7rem;
  border-radius: 999px;
  margin-bottom: 1.875rem;
  letter-spacing: 0.03em;

  &::before {
    content: '';
    width: 5px; height: 5px;
    background: ${T.accent};
    border-radius: 50%;
    flex-shrink: 0;
  }
`;

const HeroGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 2.5rem;
  align-items: flex-start;

  @media (max-width: 540px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const HeroLeft = styled.div``;

const HeroName = styled.h1`
  font-family: ${DISPLAY};
  font-size: clamp(2.6rem, 5.5vw, 3.5rem);
  font-weight: 600;
  color: ${T.text};
  line-height: 1.04;
  letter-spacing: -0.025em;
  margin-bottom: 0.6rem;
`;

const HeroRole = styled.p`
  font-size: 0.9375rem;
  font-weight: 500;
  color: ${T.text2};
  line-height: 1.5;
  margin-bottom: 1.25rem;
`;

const HeroBio = styled.p`
  font-size: 0.9375rem;
  line-height: 1.78;
  color: ${T.text2};
  max-width: 510px;
  margin-bottom: 1.875rem;
`;

const CTARow = styled.div`display: flex; flex-wrap: wrap; gap: 0.625rem;`;

const BtnPrimary = styled.a`
  display: inline-flex; align-items: center; gap: 0.4rem;
  padding: 0.5rem 1.125rem;
  background: ${T.accent};
  color: #fff;
  border: 1px solid ${T.accent};
  border-radius: 6px;
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: 0.01em;
  cursor: pointer;
  transition: background 0.15s, border-color 0.15s;
  &:hover { background: #6e1e28; border-color: #6e1e28; }
`;

const BtnSecondary = styled.a`
  display: inline-flex; align-items: center; gap: 0.4rem;
  padding: 0.5rem 1.125rem;
  background: ${T.surface};
  color: ${T.text};
  border: 1px solid ${T.border};
  border-radius: 6px;
  font-size: 0.8125rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.15s, border-color 0.15s;
  &:hover { background: ${T.surfaceAlt}; border-color: #c9c2b9; }
`;

const ProfilePhoto = styled.img`
  width: 108px; height: 108px;
  border-radius: 50%;
  object-fit: cover;
  border: 1.5px solid ${T.border};
  display: block;

  @media (max-width: 540px) {
    width: 78px; height: 78px;
    order: -1;
  }
`;

const StatsStrip = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  margin-top: 2.5rem;
  border: 1px solid ${T.border};
  border-radius: 9px;
  overflow: hidden;
  background: ${T.surface};

  @media (max-width: 500px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const StatBlock = styled.div`
  padding: 0.875rem 1.125rem;
  border-right: 1px solid ${T.border};

  &:last-child { border-right: none; }

  @media (max-width: 500px) {
    border-bottom: 1px solid ${T.border};
    &:nth-child(2n)          { border-right: none; }
    &:nth-last-child(-n+2)   { border-bottom: none; }
    &:nth-child(2n+1):not(:nth-last-child(-n+2)) { border-right: 1px solid ${T.border}; }
  }
`;

const StatVal = styled.div`
  font-family: ${MONO};
  font-size: 0.8rem;
  font-weight: 600;
  color: ${T.text};
  margin-bottom: 0.175rem;
`;

const StatLbl = styled.div`
  font-size: 0.7rem;
  font-weight: 500;
  color: ${T.text3};
  letter-spacing: 0.01em;
`;

// ─── SECTION SHELL ────────────────────────────────────────────────────────────
const SectionWrapper = styled.section`
  padding-top: 4.5rem;
  border-top: 1px solid ${T.border};
  margin-top: 0.5rem;
`;

const SectionLabel = styled.h2`
  font-family: ${SANS};
  font-size: 0.6875rem;
  font-weight: 700;
  color: ${T.accent};
  letter-spacing: 0.11em;
  text-transform: uppercase;
  margin-bottom: 2.25rem;
  padding-left: 0.75rem;
  border-left: 2px solid ${T.accent};
`;

// ─── EXPERIENCE ───────────────────────────────────────────────────────────────
const ExpList = styled.div`display: flex; flex-direction: column; gap: 2.875rem;`;

const ExpHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  margin-bottom: 0.225rem;
`;

const ExpCompany = styled.h3`
  font-size: 1rem;
  font-weight: 700;
  color: ${T.text};
`;

const ExpLocation = styled.span`
  font-size: 0.8rem;
  font-weight: 400;
  color: ${T.text3};
  margin-left: 0.3rem;
`;

const ExpDate = styled.span`
  font-family: ${MONO};
  font-size: 0.75rem;
  color: ${T.text3};
  white-space: nowrap;
`;

const ExpRole = styled.div`
  font-size: 0.875rem;
  font-weight: 600;
  color: ${T.accent};
  margin-bottom: 0.875rem;
`;

const Bullets = styled.ul`list-style: none; display: flex; flex-direction: column; gap: 0.525rem;`;

const Bullet = styled.li`
  font-size: 0.875rem;
  line-height: 1.7;
  color: ${T.text2};
  padding-left: 1.1rem;
  position: relative;

  &::before {
    content: '—';
    position: absolute; left: 0;
    color: ${T.accent};
    font-size: 0.75rem;
    top: 0.175em;
  }

  strong { color: ${T.text}; font-weight: 600; }
`;

const TechRow = styled.div`display: flex; flex-wrap: wrap; gap: 0.35rem; margin-top: 0.9rem;`;

const TechTag = styled.span`
  font-family: ${MONO};
  font-size: 0.7rem;
  color: ${T.accent};
  background: ${T.accentBg};
  border: 1px solid rgba(139, 38, 53, 0.14);
  padding: 0.175rem 0.5rem;
  border-radius: 4px;
`;

// ─── PROJECTS ─────────────────────────────────────────────────────────────────
const ProjectList = styled.div`display: flex; flex-direction: column; gap: 1.125rem;`;

const ProjectCard = styled.div`
  background: ${T.surface};
  border: 1px solid ${T.border};
  border-radius: 10px;
  padding: 1.5rem 1.625rem;
  transition: border-color 0.2s, box-shadow 0.2s;

  &:hover {
    border-color: ${T.borderStrong};
    box-shadow: 0 2px 14px rgba(0, 0, 0, 0.055);
  }
`;

const ProjectHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 0.325rem;
`;

const ProjectTitle = styled.h3`
  font-size: 1rem;
  font-weight: 700;
  color: ${T.text};
  line-height: 1.3;
`;

const ProjectGithub = styled.a`
  font-size: 0.85rem;
  color: ${T.text3};
  flex-shrink: 0;
  margin-top: 0.1rem;
  display: flex;
  transition: color 0.15s;
  &:hover { color: ${T.accent}; }
`;

const ProjectMeta = styled.div`
  font-family: ${MONO};
  font-size: 0.7rem;
  color: ${T.text3};
  margin-bottom: 0.75rem;
  line-height: 1.5;
`;

const ProjectDesc = styled.p`
  font-size: 0.875rem;
  line-height: 1.74;
  color: ${T.text2};
  strong { color: ${T.text}; font-weight: 600; }
`;

const ImpactLine = styled.div`
  font-size: 0.8125rem;
  font-weight: 600;
  color: ${T.text};
  margin-top: 0.75rem;
  padding: 0.475rem 0.75rem;
  background: ${T.accentBg};
  border-left: 2px solid ${T.accent};
  border-radius: 0 5px 5px 0;
`;

// ─── SKILLS ───────────────────────────────────────────────────────────────────
const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  @media (max-width: 560px) { grid-template-columns: 1fr; }
`;

const SkillCard = styled.div`
  background: ${T.surface};
  border: 1px solid ${T.border};
  border-radius: 10px;
  padding: 1.25rem 1.375rem;
`;

const SkillCategory = styled.h3`
  font-size: 0.6875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.09em;
  color: ${T.text3};
  margin-bottom: 0.875rem;
`;

const PillList = styled.div`display: flex; flex-wrap: wrap; gap: 0.4rem;`;

const Pill = styled.span`
  font-size: 0.8125rem;
  font-weight: 500;
  color: ${T.text};
  background: ${T.bg};
  border: 1px solid ${T.border};
  padding: 0.3rem 0.7rem;
  border-radius: 5px;
`;

// ─── EDUCATION ────────────────────────────────────────────────────────────────
const EduCard = styled.div`
  background: ${T.surface};
  border: 1px solid ${T.border};
  border-radius: 10px;
  padding: 1.625rem;
`;

const EduTop = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1rem;
`;

const SchoolName = styled.h3`
  font-size: 1.0625rem;
  font-weight: 700;
  color: ${T.text};
  margin-bottom: 0.225rem;
`;

const Degree = styled.p`
  font-size: 0.875rem;
  font-weight: 600;
  color: ${T.accent};
  margin-bottom: 0.275rem;
`;

const EduMeta = styled.p`
  font-size: 0.8rem;
  color: ${T.text3};
`;

const GpaBadge = styled.span`
  font-family: ${MONO};
  font-size: 0.8rem;
  font-weight: 700;
  color: ${T.accent};
  background: ${T.accentBg};
  border: 1px solid rgba(139, 38, 53, 0.16);
  padding: 0.3rem 0.7rem;
  border-radius: 5px;
  white-space: nowrap;
`;

const HonorsList = styled.div`display: flex; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 1.25rem;`;

const HonorTag = styled.span`
  font-size: 0.775rem;
  font-weight: 500;
  color: ${T.text2};
  background: ${T.bg};
  border: 1px solid ${T.border};
  padding: 0.275rem 0.625rem;
  border-radius: 5px;
`;

const CourseworkLabel = styled.div`
  font-size: 0.6875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.09em;
  color: ${T.text3};
  margin-bottom: 0.55rem;
`;

const CourseList = styled.div`display: flex; flex-wrap: wrap; gap: 0.375rem;`;

const CourseChip = styled.span`
  font-size: 0.775rem;
  color: ${T.text2};
  background: ${T.bg};
  border: 1px solid ${T.border};
  padding: 0.25rem 0.6rem;
  border-radius: 4px;
`;

// ─── FOOTER ───────────────────────────────────────────────────────────────────
const FooterEl = styled.footer`
  margin-top: 5.5rem;
  padding: 2.25rem 0;
  border-top: 1px solid ${T.border};
`;

const FooterInner = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
  font-size: 0.8rem;
  color: ${T.text3};
`;

const FooterLinks = styled.div`display: flex; gap: 1.5rem;`;

const FooterLink = styled.a`
  color: ${T.text3};
  transition: color 0.15s;
  &:hover { color: ${T.text2}; }
`;

// ─── TOAST ────────────────────────────────────────────────────────────────────
const Toast = styled.div`
  position: fixed; bottom: 1.75rem; right: 1.75rem; z-index: 100;
  background: ${T.text};
  color: #fff;
  padding: 0.6rem 1rem;
  border-radius: 7px;
  font-size: 0.8rem;
  font-weight: 500;
  display: flex; align-items: center; gap: 0.4rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.14);
  animation: ${fadeUp} 0.2s ease both;
`;

// ─── DATA ─────────────────────────────────────────────────────────────────────
const experience = [
  {
    company: 'Barclays',
    location: 'Whippany, NJ',
    role: 'Software Engineering Intern',
    date: 'Jun – Aug 2026',
    bullets: [
      <>Modernized inventory management services from <strong>Java 17 to Java 21</strong> across 3+ core banking applications, improving maintainability and enterprise compatibility.</>,
      <>Automated 5 stages of the RTSR Day 0 load workflow using <strong>Python, Oracle SQL, and AutoSys API</strong>, eliminating manual operational steps and reducing execution time by <strong>6–8 hours</strong>.</>,
      <>Supported backend modernization with <strong>Spring Boot</strong> to improve data reliability for daily inventory and stock record workflows.</>,
    ],
    tech: ['Java 21', 'Spring Boot', 'Python', 'Oracle SQL', 'AutoSys API'],
  },
  {
    company: 'Stanford University',
    location: 'Remote',
    role: 'Section Leader · Code in Place',
    date: 'Apr – Jun 2026',
    bullets: [
      <>Instructed in Stanford's global CS initiative serving <strong>20,000+ students across 150+ countries</strong>.</>,
      <>Led weekly remote sections for <strong>15 students</strong>, covering Python fundamentals, control flow, debugging, and algorithmic thinking.</>,
    ],
    tech: ['Python', 'Code Review', 'CS Pedagogy'],
  },
  {
    company: 'Penske Transportation Services',
    location: 'Reading, PA',
    role: 'Software Engineering Intern',
    date: 'May – Aug 2025',
    bullets: [
      <>Built a quality control app streamlining inspections for <strong>50,000 trucks</strong>, projected to save <strong>6,000+ hours annually</strong>.</>,
      <>Engineered modular microservices using <strong>Native Federation, Spring Boot, and SQL</strong>; deployed to enterprise <strong>OpenShift</strong> environments.</>,
      <>Integrated Retrieval-Augmented Generation via <strong>Azure AI Foundry</strong> for contract Q&amp;A, projected to save <strong>35,000+ hours annually</strong>.</>,
    ],
    tech: ['Spring Boot', 'Native Federation', 'Azure AI Foundry', 'OpenShift', 'SQL'],
  },
];

const projects = [
  {
    title: 'Kyron Medical — Insurance Automation Bot',
    meta: 'Python · Playwright · Tesseract OCR · OpenAI API · Feb 2026',
    github: 'https://github.com/manasvohal',
    desc: 'Built a Python and Playwright web automation bot that extracts structured data from dynamic DOM elements and nested iframes across healthcare portals. Integrated an NLP pipeline using Tesseract OCR and OpenAI API with fuzzy matching to verify policy numbers across 200+ insurance cards per run.',
    impact: '8+ hours of daily manual workflow eliminated end-to-end',
  },
  {
    title: 'Snaptern — AI Desktop App & Internship Tracker',
    meta: 'Electron.js · Node.js · Tesseract.js · OpenAI API · Jul 2025',
    github: 'https://github.com/manasvohal',
    desc: 'Developed an Electron.js desktop app with OCR screenshot parsing at 90%+ accuracy across 1,000+ job posting images, full CRUD state management, JSON import/export, and offline fallback. Added a Gmail NLP bot to auto-parse application confirmation emails for 50+ active users.',
    impact: '60% reduction in application tracking overhead · zero downtime',
  },
  {
    title: 'ReachSearch — Faculty Research & Outreach Platform',
    meta: 'Node.js · MongoDB · AWS Elastic Beanstalk · Swift · OpenRouter · Mar 2025',
    github: 'https://github.com/manasvohal',
    desc: 'Built a scalable web scraper (Node.js + Cheerio) extracting 300+ CS faculty profiles from Rutgers and UMD. Designed a MongoDB backend with indexed keyword search at sub-100ms query performance, served via an AWS Elastic Beanstalk REST API. Developed a Swift iOS client using OpenRouter LLM to auto-generate personalized outreach drafts.',
    impact: '250+ student users on the platform',
  },
];

const skills = [
  { category: 'Languages', items: ['Python', 'SQL', 'R', 'Java', 'C/C++', 'JavaScript', 'TypeScript'] },
  { category: 'Frameworks & Libraries', items: ['Spring Boot', 'FastAPI', 'Flask', 'React', 'Node.js', 'Electron.js', 'Playwright'] },
  { category: 'Databases & Cloud', items: ['PostgreSQL', 'Oracle SQL', 'MongoDB', 'AWS', 'Docker', 'Snowflake', 'OpenShift'] },
  { category: 'Data & Tooling', items: ['Pandas', 'NumPy', 'Matplotlib', 'Tableau', 'Jupyter', 'Tesseract OCR', 'Excel'] },
];

const courses = [
  'Data Structures',
  'Intro to Data Science',
  'Design & Analysis of Algorithms',
  'Discrete Mathematics I & II',
  'Computer Architecture',
  'Principles of Info & Data Management',
  'Numerical Analysis & Computing',
  'Machine Learning Principles',
];

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [toast, setToast] = useState('');

  const copy = (text, label) => {
    navigator.clipboard.writeText(text);
    setToast(label);
    setTimeout(() => setToast(''), 2500);
  };

  return (
    <Page>
      {toast && (
        <Toast>
          <FontAwesomeIcon icon={faCheck} size="xs" /> Copied {toast}
        </Toast>
      )}

      {/* ── Navigation ── */}
      <Nav>
        <NavInner>
          <NavLogo href="#">mv.</NavLogo>
          <NavLinks>
            <NavLink href="#experience">Experience</NavLink>
            <NavLink href="#projects">Projects</NavLink>
            <NavLink href="#skills">Skills</NavLink>
            <NavLink href="#education">Education</NavLink>
          </NavLinks>
          <NavIcons>
            <NavIcon href="https://github.com/manasvohal" target="_blank" rel="noopener noreferrer" title="GitHub">
              <FontAwesomeIcon icon={faGithub} />
            </NavIcon>
            <NavIcon href="https://linkedin.com/in/manas-vohal" target="_blank" rel="noopener noreferrer" title="LinkedIn">
              <FontAwesomeIcon icon={faLinkedin} />
            </NavIcon>
            <NavIcon href="mailto:mv741@scarletmail.rutgers.edu" title="Email">
              <FontAwesomeIcon icon={faEnvelope} />
            </NavIcon>
          </NavIcons>
        </NavInner>
      </Nav>

      <Container>
        {/* ── Hero ── */}
        <HeroSection>
          <StatusBadge>Open to Summer 2027 Internships</StatusBadge>

          <HeroGrid>
            <HeroLeft>
              <HeroName>Manas Vohal</HeroName>
              <HeroRole>
                Computer Science &amp; Data Science · Rutgers University (Honors College)
              </HeroRole>
              <HeroBio>
                Junior at Rutgers building full-stack and backend systems — Java modernization at
                Barclays, automation pipelines saving thousands of hours at Penske, and tools used
                by hundreds of students. Focused on data engineering, distributed systems, and
                applied ML.
              </HeroBio>
              <CTARow>
                <BtnPrimary href="/Manas_Vohal_Resume.pdf" target="_blank" rel="noopener noreferrer">
                  Resume ↗
                </BtnPrimary>
                <BtnSecondary href="https://github.com/manasvohal" target="_blank" rel="noopener noreferrer">
                  <FontAwesomeIcon icon={faGithub} /> GitHub
                </BtnSecondary>
                <BtnSecondary href="https://linkedin.com/in/manas-vohal" target="_blank" rel="noopener noreferrer">
                  <FontAwesomeIcon icon={faLinkedin} /> LinkedIn
                </BtnSecondary>
                <BtnSecondary as="button" onClick={() => copy('mv741@scarletmail.rutgers.edu', 'email')}>
                  <FontAwesomeIcon icon={faCopy} /> Email
                </BtnSecondary>
              </CTARow>
            </HeroLeft>

            <ProfilePhoto src="/manas-photo.jpg" alt="Manas Vohal" />
          </HeroGrid>

          <StatsStrip>
            <StatBlock>
              <StatVal>Barclays '26</StatVal>
              <StatLbl>Incoming SWE Intern</StatLbl>
            </StatBlock>
            <StatBlock>
              <StatVal>Stanford CiP</StatVal>
              <StatLbl>20K+ Students</StatLbl>
            </StatBlock>
            <StatBlock>
              <StatVal>Penske '25</StatVal>
              <StatLbl>50K Fleet App & RAG</StatLbl>
            </StatBlock>
            <StatBlock>
              <StatVal>GPA 3.6 / 4.0</StatVal>
              <StatLbl>Honors College</StatLbl>
            </StatBlock>
          </StatsStrip>
        </HeroSection>

        {/* ── Experience ── */}
        <SectionWrapper id="experience">
          <SectionLabel>Experience</SectionLabel>
          <ExpList>
            {experience.map((exp) => (
              <div key={exp.company}>
                <ExpHeader>
                  <div>
                    <ExpCompany>
                      {exp.company}
                      <ExpLocation>— {exp.location}</ExpLocation>
                    </ExpCompany>
                  </div>
                  <ExpDate>{exp.date}</ExpDate>
                </ExpHeader>
                <ExpRole>{exp.role}</ExpRole>
                <Bullets>
                  {exp.bullets.map((b, i) => <Bullet key={i}>{b}</Bullet>)}
                </Bullets>
                <TechRow>
                  {exp.tech.map(t => <TechTag key={t}>{t}</TechTag>)}
                </TechRow>
              </div>
            ))}
          </ExpList>
        </SectionWrapper>

        {/* ── Projects ── */}
        <SectionWrapper id="projects">
          <SectionLabel>Projects</SectionLabel>
          <ProjectList>
            {projects.map((p) => (
              <ProjectCard key={p.title}>
                <ProjectHeader>
                  <ProjectTitle>{p.title}</ProjectTitle>
                  <ProjectGithub href={p.github} target="_blank" rel="noopener noreferrer" title="GitHub">
                    <FontAwesomeIcon icon={faGithub} />
                  </ProjectGithub>
                </ProjectHeader>
                <ProjectMeta>{p.meta}</ProjectMeta>
                <ProjectDesc>{p.desc}</ProjectDesc>
                <ImpactLine>↓ {p.impact}</ImpactLine>
              </ProjectCard>
            ))}
          </ProjectList>
        </SectionWrapper>

        {/* ── Skills ── */}
        <SectionWrapper id="skills">
          <SectionLabel>Technical Skills</SectionLabel>
          <SkillsGrid>
            {skills.map((s) => (
              <SkillCard key={s.category}>
                <SkillCategory>{s.category}</SkillCategory>
                <PillList>
                  {s.items.map(item => <Pill key={item}>{item}</Pill>)}
                </PillList>
              </SkillCard>
            ))}
          </SkillsGrid>
        </SectionWrapper>

        {/* ── Education ── */}
        <SectionWrapper id="education">
          <SectionLabel>Education</SectionLabel>
          <EduCard>
            <EduTop>
              <div>
                <SchoolName>Rutgers University – New Brunswick</SchoolName>
                <Degree>B.S. Computer Science &amp; B.S. Data Science (Double Major)</Degree>
                <EduMeta>New Brunswick, NJ · Expected December 2027</EduMeta>
              </div>
              <GpaBadge>3.6 / 4.0</GpaBadge>
            </EduTop>
            <HonorsList>
              {['Honors College', "Dean's List", "Dean's Scholarship"].map(h => (
                <HonorTag key={h}>{h}</HonorTag>
              ))}
            </HonorsList>
            <CourseworkLabel>Relevant Coursework</CourseworkLabel>
            <CourseList>
              {courses.map(c => <CourseChip key={c}>{c}</CourseChip>)}
            </CourseList>
          </EduCard>
        </SectionWrapper>
      </Container>

      {/* ── Footer ── */}
      <FooterEl>
        <Container>
          <FooterInner>
            <span>© {new Date().getFullYear()} Manas Vohal · Built with React & Vite</span>
            <FooterLinks>
              <FooterLink href="https://github.com/manasvohal" target="_blank" rel="noopener noreferrer">GitHub</FooterLink>
              <FooterLink href="https://linkedin.com/in/manas-vohal" target="_blank" rel="noopener noreferrer">LinkedIn</FooterLink>
              <FooterLink href="mailto:mv741@scarletmail.rutgers.edu">Email</FooterLink>
            </FooterLinks>
          </FooterInner>
        </Container>
      </FooterEl>
    </Page>
  );
}
