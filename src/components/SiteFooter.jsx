import styled from 'styled-components';
import Container from './ui/Container';
import ExternalLink from './ui/ExternalLink';
import { profile } from '../data/profile';

const FooterEl = styled.footer`
  margin-top: 5.5rem;
  padding: var(--space-6) 0;
  border-top: 1px solid var(--border);
`;

const Inner = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-3);
  font-size: var(--fs-sm);
  color: var(--text-3);
`;

const Links = styled.div`display: flex; gap: var(--space-5);`;

const linkStyle = `
  color: var(--text-3);
  min-height: 44px;
  display: flex; align-items: center;
  transition: color 150ms;
  &:hover { color: var(--text-2); }
`;

const Link = styled(ExternalLink)`${linkStyle}`;
const MailLink = styled.a`${linkStyle}`;

export default function SiteFooter() {
  return (
    <FooterEl>
      <Container>
        <Inner>
          <span>© {new Date().getFullYear()} {profile.name} · Built with React & Vite</span>
          <Links>
            <Link href={profile.github}>GitHub</Link>
            <Link href={profile.linkedin}>LinkedIn</Link>
            <MailLink href={`mailto:${profile.email}`}>Email</MailLink>
          </Links>
        </Inner>
      </Container>
    </FooterEl>
  );
}
