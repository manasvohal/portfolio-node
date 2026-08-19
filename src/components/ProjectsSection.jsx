import Section from './ui/Section';
import ListRow from './ui/ListRow';
import { projects } from '../data/projects';

export default function ProjectsSection() {
  return (
    <Section id="projects" label="Projects">
      {projects.map((p) => (
        <ListRow
          key={p.title}
          name={p.title}
          year={p.year}
          description={p.desc}
          bullets={[p.outcome]}
          meta={p.meta}
        />
      ))}
    </Section>
  );
}
