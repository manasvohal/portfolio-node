import styled from 'styled-components';
import Section from './ui/Section';
import { skills } from '../data/skills';

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`;

const Category = styled.div`
  font-size: var(--fs-small);
  font-weight: var(--fw-medium);
  color: var(--text);
  margin-bottom: 0.3rem;
`;

const Items = styled.p`
  font-size: var(--fs-body);
  line-height: 1.6;
  color: var(--text-muted);
`;

export default function SkillsSection() {
  return (
    <Section id="skills" label="Technical Skills">
      <List>
        {skills.map((s) => (
          <div key={s.category}>
            <Category>{s.category}</Category>
            <Items>{s.items.join(' · ')}</Items>
          </div>
        ))}
      </List>
    </Section>
  );
}
