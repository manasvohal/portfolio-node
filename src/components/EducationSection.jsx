import styled from 'styled-components';
import Section from './ui/Section';
import { education } from '../data/education';

const Card = styled.div`
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 1.625rem;
`;

const Top = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  flex-wrap: wrap;
  gap: var(--space-4);
  margin-bottom: var(--space-4);
`;

const SchoolName = styled.h3`
  font-size: var(--fs-md);
  font-weight: var(--fw-bold);
  color: var(--text);
  margin-bottom: 0.225rem;
`;

const Degree = styled.p`
  font-size: var(--fs-base);
  font-weight: var(--fw-semibold);
  color: var(--accent);
  margin-bottom: 0.275rem;
`;

const Meta = styled.p`
  font-size: var(--fs-sm);
  color: var(--text-3);
`;

const GpaBadge = styled.span`
  font-family: var(--mono);
  font-size: var(--fs-sm);
  font-weight: var(--fw-bold);
  color: var(--accent);
  background: var(--accent-bg);
  border: 1px solid rgba(139, 38, 53, 0.16);
  padding: 0.3rem 0.7rem;
  border-radius: var(--radius-md);
  white-space: nowrap;
`;

const HonorsList = styled.div`display: flex; flex-wrap: wrap; gap: 0.4rem; margin-bottom: var(--space-5);`;

const HonorTag = styled.span`
  font-size: var(--fs-sm);
  font-weight: var(--fw-medium);
  color: var(--text-2);
  background: var(--bg);
  border: 1px solid var(--border);
  padding: 0.275rem 0.625rem;
  border-radius: var(--radius-md);
`;

const CourseworkLabel = styled.div`
  font-size: var(--fs-2xs);
  font-weight: var(--fw-bold);
  text-transform: uppercase;
  letter-spacing: 0.09em;
  color: var(--text-3);
  margin-bottom: 0.55rem;
`;

const CourseList = styled.div`display: flex; flex-wrap: wrap; gap: 0.375rem;`;

const CourseChip = styled.span`
  font-size: var(--fs-sm);
  color: var(--text-2);
  background: var(--bg);
  border: 1px solid var(--border);
  padding: 0.25rem 0.6rem;
  border-radius: var(--radius-sm);
`;

export default function EducationSection() {
  return (
    <Section id="education" label="Education">
      <Card>
        <Top>
          <div>
            <SchoolName>{education.school}</SchoolName>
            <Degree>{education.degree}</Degree>
            <Meta>{education.meta}</Meta>
          </div>
          <GpaBadge>{education.gpa}</GpaBadge>
        </Top>
        <HonorsList>
          {education.honors.map((h) => <HonorTag key={h}>{h}</HonorTag>)}
        </HonorsList>
        <CourseworkLabel>Relevant Coursework</CourseworkLabel>
        <CourseList>
          {education.coursework.map((c) => <CourseChip key={c}>{c}</CourseChip>)}
        </CourseList>
      </Card>
    </Section>
  );
}
