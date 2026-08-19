import styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import Section from './ui/Section';
import ExternalLink from './ui/ExternalLink';
import { projects } from '../data/projects';

const List = styled.div`display: flex; flex-direction: column; gap: 1.125rem;`;

const Card = styled.div`
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 1.5rem 1.625rem;
  transition: border-color 200ms, box-shadow 200ms;

  &:hover {
    border-color: var(--border-strong);
    box-shadow: 0 2px 14px rgba(0, 0, 0, 0.055);
  }
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 0.325rem;
`;

const Title = styled.h3`
  font-size: var(--fs-md);
  font-weight: var(--fw-bold);
  color: var(--text);
  line-height: 1.3;
`;

const GithubLink = styled(ExternalLink)`
  color: var(--text-3);
  flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  min-width: 44px; min-height: 44px;
  margin: -0.5rem -0.75rem 0 0;
  transition: color 150ms;
  &:hover { color: var(--accent); }
`;

const Meta = styled.div`
  font-family: var(--mono);
  font-size: var(--fs-xs);
  color: var(--text-3);
  margin-bottom: var(--space-3);
  line-height: 1.5;
`;

const Desc = styled.p`
  font-size: var(--fs-base);
  line-height: 1.74;
  color: var(--text-2);
  max-width: 68ch;
`;

const Impact = styled.div`
  font-size: var(--fs-sm);
  font-weight: var(--fw-semibold);
  color: var(--text);
  margin-top: var(--space-3);
  padding: 0.475rem 0.75rem;
  background: var(--accent-bg);
  border-left: 2px solid var(--accent);
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
`;

export default function ProjectsSection() {
  return (
    <Section id="projects" label="Projects">
      <List>
        {projects.map((p) => (
          <Card key={p.title}>
            <Header>
              <Title>{p.title}</Title>
              <GithubLink href={p.github} title="GitHub">
                <FontAwesomeIcon icon={faGithub} />
              </GithubLink>
            </Header>
            <Meta>{p.meta}</Meta>
            <Desc>{p.desc}</Desc>
            <Impact>↑ {p.impact}</Impact>
          </Card>
        ))}
      </List>
    </Section>
  );
}
