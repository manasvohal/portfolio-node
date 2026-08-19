import styled from 'styled-components';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import EducationSection from './components/EducationSection';
import SiteFooter from './components/SiteFooter';
import Container from './components/ui/Container';

const Page = styled.div`
  min-height: 100vh;
  padding-top: var(--space-page-top);
  padding-bottom: var(--space-section-gap);
`;

export default function App() {
  return (
    <Page>
      <Container>
        <Navbar />
        <Hero />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <EducationSection />
        <SiteFooter />
      </Container>
    </Page>
  );
}
