import Section from './ui/Section';
import ListRow from './ui/ListRow';
import { education } from '../data/education';

export default function EducationSection() {
  return (
    <Section id="education" label="Education">
      <ListRow
        name={education.school}
        sub={`— ${education.location}`}
        year={education.expected}
        description={`${education.degree} · GPA ${education.gpa}`}
        bullets={[education.honors.join(' · ')]}
        meta={`Coursework: ${education.coursework.join(' · ')}`}
      />
    </Section>
  );
}
