import styled, { keyframes } from 'styled-components';
import ExternalLink from './ui/ExternalLink';
import { bp } from '../theme';
import { profile } from '../data/profile';

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const HeroSection = styled.section`
  margin-top: var(--space-nav-hero);
  animation: ${fadeUp} 0.4s ease both;
`;

const Name = styled.h1`
  font-size: var(--fs-name);
  font-weight: var(--fw-semibold);
  color: var(--text);
  letter-spacing: -0.02em;
  line-height: 1.15;

  @media (max-width: ${bp.mobile}) {
    font-size: var(--fs-name-mobile);
  }
`;

const Role = styled.p`
  font-size: var(--fs-body);
  color: var(--text-muted);
  margin-top: var(--space-name-role);
`;

const Bio = styled.p`
  font-size: var(--fs-body);
  line-height: 1.6;
  color: var(--text-muted);
  max-width: 68ch;
  margin-top: var(--space-block);
`;

const LinkRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem var(--space-link-gap);
  margin-top: var(--space-block);
`;

const linkStyle = `
  font-size: var(--fs-small);
  color: var(--text-muted);
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  transition: color 150ms;
  &:hover { color: var(--text); }
`;

const HeroLink = styled(ExternalLink)`${linkStyle}`;
const MailLink = styled.a`${linkStyle}`;

export default function Hero() {
  return (
    <HeroSection>
      <Name>{profile.name}</Name>
      <Role>{profile.role}</Role>
      <Bio>{profile.bio}</Bio>
      <LinkRow>
        <MailLink href={`mailto:${profile.email}`}>Email ↗</MailLink>
        <HeroLink href={profile.github}>GitHub ↗</HeroLink>
        <HeroLink href={profile.linkedin}>LinkedIn ↗</HeroLink>
        <HeroLink href={profile.resumeHref}>Resume ↗</HeroLink>
      </LinkRow>
    </HeroSection>
  );
}
