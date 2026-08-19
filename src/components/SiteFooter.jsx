import styled from 'styled-components';
import ExternalLink from './ui/ExternalLink';
import { profile } from '../data/profile';

const FooterEl = styled.footer`
  margin-top: var(--space-section-gap);
  padding-top: var(--space-divider);
  border-top: 1px solid var(--hairline);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
  font-size: var(--fs-small);
  color: var(--text-muted);
`;

const Links = styled.div`
  display: flex;
  gap: var(--space-link-gap);
`;

const linkStyle = `
  color: var(--text-muted);
  min-height: 44px;
  display: flex;
  align-items: center;
  transition: color 150ms;
  &:hover { color: var(--text); }
`;

const Link = styled(ExternalLink)`${linkStyle}`;
const MailLink = styled.a`${linkStyle}`;

export default function SiteFooter() {
  return (
    <FooterEl>
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <Links>
        <Link href={profile.github}>GitHub</Link>
        <Link href={profile.linkedin}>LinkedIn</Link>
        <MailLink href={`mailto:${profile.email}`}>Email</MailLink>
      </Links>
    </FooterEl>
  );
}
