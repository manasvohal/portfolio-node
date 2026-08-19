import styled, { keyframes } from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faCopy } from '@fortawesome/free-solid-svg-icons';
import ExternalLink from './ui/ExternalLink';
import Button from './ui/Button';
import { bp } from '../theme';
import { profile } from '../data/profile';

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const HeroSection = styled.section`
  padding: 6.5rem 0 3.75rem;
  animation: ${fadeUp} 0.55s ease both;
  @media (max-width: ${bp.mobile}) { padding: 5.5rem 0 2.75rem; }
`;

const StatusBadge = styled.div`
  display: inline-flex; align-items: center; gap: 0.5rem;
  font-family: var(--mono);
  font-size: var(--fs-xs);
  font-weight: var(--fw-medium);
  color: var(--accent);
  background: var(--accent-bg);
  border: 1px solid rgba(139, 38, 53, 0.16);
  padding: 0.275rem 0.7rem;
  border-radius: var(--radius-full);
  margin-bottom: var(--space-5);
  letter-spacing: 0.03em;

  &::before {
    content: '';
    width: 5px; height: 5px;
    background: var(--accent);
    border-radius: 50%;
    flex-shrink: 0;
  }
`;

const HeroGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 2.5rem;
  align-items: flex-start;

  @media (max-width: ${bp.small}) {
    grid-template-columns: 1fr;
    gap: var(--space-5);
  }
`;

const HeroName = styled.h1`
  font-family: var(--display);
  font-size: var(--fs-hero);
  font-weight: var(--fw-semibold);
  color: var(--text);
  line-height: 1.04;
  letter-spacing: -0.025em;
  margin-bottom: 0.6rem;
`;

const HeroRole = styled.p`
  font-size: var(--fs-base);
  font-weight: var(--fw-medium);
  color: var(--text-2);
  line-height: 1.5;
  margin-bottom: var(--space-4);
`;

const HeroBio = styled.p`
  font-size: var(--fs-base);
  line-height: 1.78;
  color: var(--text-2);
  max-width: 62ch;
  margin-bottom: var(--space-5);
`;

const CTARow = styled.div`display: flex; flex-wrap: wrap; gap: 0.625rem;`;

const ProfilePhoto = styled.img`
  width: 108px; height: 108px;
  border-radius: 50%;
  object-fit: cover;
  border: 1.5px solid var(--border);
  display: block;

  @media (max-width: ${bp.small}) {
    width: 78px; height: 78px;
    order: -1;
  }
`;

const StatsStrip = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  margin-top: var(--space-6);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--surface);

  @media (max-width: ${bp.small}) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const StatBlock = styled.div`
  padding: 0.875rem 1.125rem;
  border-right: 1px solid var(--border);

  &:last-child { border-right: none; }

  @media (max-width: ${bp.small}) {
    border-bottom: 1px solid var(--border);
    &:nth-child(2n)          { border-right: none; }
    &:nth-last-child(-n+2)   { border-bottom: none; }
    &:nth-child(2n+1):not(:nth-last-child(-n+2)) { border-right: 1px solid var(--border); }
  }
`;

const StatVal = styled.div`
  font-family: var(--mono);
  font-size: var(--fs-xs);
  font-weight: var(--fw-semibold);
  color: var(--text);
  margin-bottom: 0.175rem;
`;

const StatLbl = styled.div`
  font-size: var(--fs-xs);
  font-weight: var(--fw-medium);
  color: var(--text-3);
  letter-spacing: 0.01em;
`;

export default function Hero({ onCopyEmail }) {
  return (
    <HeroSection>
      <StatusBadge>{profile.status}</StatusBadge>

      <HeroGrid>
        <div>
          <HeroName>{profile.name}</HeroName>
          <HeroRole>{profile.role}</HeroRole>
          <HeroBio>{profile.bio}</HeroBio>
          <CTARow>
            <Button variant="primary" href={profile.resumeHref} target="_blank" rel="noopener noreferrer">
              Resume ↗
            </Button>
            <Button as={ExternalLink} href={profile.github}>
              <FontAwesomeIcon icon={faGithub} /> GitHub
            </Button>
            <Button as={ExternalLink} href={profile.linkedin}>
              <FontAwesomeIcon icon={faLinkedin} /> LinkedIn
            </Button>
            <Button as="button" type="button" onClick={onCopyEmail}>
              <FontAwesomeIcon icon={faCopy} /> Email
            </Button>
          </CTARow>
        </div>

        <ProfilePhoto src={profile.photo} alt={profile.name} />
      </HeroGrid>

      <StatsStrip>
        {profile.stats.map((s) => (
          <StatBlock key={s.label}>
            <StatVal>{s.value}</StatVal>
            <StatLbl>{s.label}</StatLbl>
          </StatBlock>
        ))}
      </StatsStrip>
    </HeroSection>
  );
}
