import styled from 'styled-components';
import Section from './ui/Section';
import { skills } from '../data/skills';
import { bp } from '../theme';

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-4);
  @media (max-width: ${bp.mobile}) { grid-template-columns: 1fr; }
`;

const Card = styled.div`
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 1.25rem 1.375rem;
`;

const Category = styled.h3`
  font-size: var(--fs-2xs);
  font-weight: var(--fw-bold);
  text-transform: uppercase;
  letter-spacing: 0.09em;
  color: var(--text-3);
  margin-bottom: var(--space-3);
`;

const PillList = styled.div`display: flex; flex-wrap: wrap; gap: 0.4rem;`;

const Pill = styled.span`
  font-size: var(--fs-sm);
  font-weight: var(--fw-medium);
  color: var(--text);
  background: var(--bg);
  border: 1px solid var(--border);
  padding: 0.3rem 0.7rem;
  border-radius: var(--radius-md);
`;

export default function SkillsSection() {
  return (
    <Section id="skills" label="Technical Skills">
      <Grid>
        {skills.map((s) => (
          <Card key={s.category}>
            <Category>{s.category}</Category>
            <PillList>
              {s.items.map((item) => <Pill key={item}>{item}</Pill>)}
            </PillList>
          </Card>
        ))}
      </Grid>
    </Section>
  );
}
