import { useState } from 'react';
import styled from 'styled-components';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import EducationSection from './components/EducationSection';
import SiteFooter from './components/SiteFooter';
import Toast from './components/Toast';
import Container from './components/ui/Container';
import { profile } from './data/profile';

const Page = styled.div`min-height: 100vh;`;

export default function App() {
  const [toast, setToast] = useState('');

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setToast('email');
    setTimeout(() => setToast(''), 2500);
  };

  return (
    <Page>
      <Toast message={toast && `Copied ${toast}`} />
      <Navbar />
      <Container>
        <Hero onCopyEmail={copyEmail} />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <EducationSection />
      </Container>
      <SiteFooter />
    </Page>
  );
}
