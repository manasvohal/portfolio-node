import Section from './ui/Section';
import ListRow from './ui/ListRow';
import { experience } from '../data/experience';

export default function ExperienceSection() {
  return (
    <Section id="experience" label="Experience">
      {experience.map((exp) => (
        <ListRow
          key={exp.company}
          name={exp.company}
          sub={`— ${exp.location}`}
          year={exp.date}
          description={exp.role}
          bullets={exp.bullets}
          meta={exp.tech.join(' · ')}
        />
      ))}
    </Section>
  );
}
