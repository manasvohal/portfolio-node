import styled from 'styled-components';
import Section from './ui/Section';
import RichText from './ui/RichText';
import { experience } from '../data/experience';

const List = styled.div`display: flex; flex-direction: column; gap: 2.875rem;`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  margin-bottom: 0.225rem;
`;

const Company = styled.h3`
  font-size: var(--fs-md);
  font-weight: var(--fw-bold);
  color: var(--text);
`;

const Location = styled.span`
  font-size: var(--fs-sm);
  font-weight: var(--fw-regular);
  color: var(--text-3);
  margin-left: 0.3rem;
`;

const Date = styled.span`
  font-family: var(--mono);
  font-size: var(--fs-xs);
  color: var(--text-3);
  white-space: nowrap;
`;

const Role = styled.div`
  font-size: var(--fs-base);
  font-weight: var(--fw-semibold);
  color: var(--accent);
  margin-bottom: var(--space-3);
`;

const Bullets = styled.ul`list-style: none; display: flex; flex-direction: column; gap: 0.525rem;`;

const Bullet = styled.li`
  font-size: var(--fs-base);
  line-height: 1.7;
  color: var(--text-2);
  padding-left: 1.1rem;
  position: relative;
  max-width: 68ch;

  &::before {
    content: '—';
    position: absolute; left: 0;
    color: var(--accent);
    font-size: var(--fs-xs);
    top: 0.175em;
  }

  strong { color: var(--text); font-weight: var(--fw-semibold); }
`;

const TechRow = styled.div`display: flex; flex-wrap: wrap; gap: 0.35rem; margin-top: var(--space-3);`;

const TechTag = styled.span`
  font-family: var(--mono);
  font-size: var(--fs-xs);
  color: var(--text-2);
  background: var(--surface-alt);
  border: 1px solid var(--border);
  padding: 0.175rem 0.5rem;
  border-radius: var(--radius-sm);
`;

export default function ExperienceSection() {
  return (
    <Section id="experience" label="Experience">
      <List>
        {experience.map((exp) => (
          <div key={exp.company}>
            <Header>
              <div>
                <Company>
                  {exp.company}
                  <Location>— {exp.location}</Location>
                </Company>
              </div>
              <Date>{exp.date}</Date>
            </Header>
            <Role>{exp.role}</Role>
            <Bullets>
              {exp.bullets.map((b, i) => (
                <Bullet key={i}><RichText text={b} /></Bullet>
              ))}
            </Bullets>
            <TechRow>
              {exp.tech.map((t) => <TechTag key={t}>{t}</TechTag>)}
            </TechRow>
          </div>
        ))}
      </List>
    </Section>
  );
}
