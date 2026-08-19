import styled from 'styled-components';
import RichText from './RichText';

const Row = styled.div`
  padding-bottom: var(--space-divider);
  margin-bottom: var(--space-divider);
  border-bottom: 1px solid var(--hairline);

  &:last-of-type {
    border-bottom: none;
    margin-bottom: 0;
    padding-bottom: 0;
  }
`;

const Top = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 1rem;
`;

const Name = styled.h3`
  font-size: var(--fs-heading);
  font-weight: var(--fw-semibold);
  color: var(--text);
`;

const Sub = styled.span`
  font-size: var(--fs-small);
  font-weight: var(--fw-regular);
  color: var(--text-muted);
  margin-left: 0.4rem;
`;

const Year = styled.span`
  font-size: var(--fs-small);
  font-weight: var(--fw-regular);
  color: var(--text-muted);
  white-space: nowrap;
  flex-shrink: 0;
`;

const Description = styled.p`
  font-size: var(--fs-body);
  line-height: 1.6;
  color: var(--text-muted);
  margin-top: var(--space-row-desc);
  max-width: 65ch;
`;

const Bullets = styled.ul`
  list-style: none;
  margin-top: 0.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
`;

const Bullet = styled.li`
  font-size: var(--fs-small);
  line-height: 1.6;
  color: var(--text-muted);
  padding-left: 0.9rem;
  position: relative;
  max-width: 65ch;

  &::before {
    content: '•';
    position: absolute;
    left: 0;
    color: var(--text-muted);
  }

  strong { color: var(--text); font-weight: var(--fw-medium); }
`;

const Meta = styled.div`
  font-size: var(--fs-small);
  color: var(--text-muted);
  margin-top: 0.5rem;
`;

/**
 * The one row pattern every section (Experience, Projects, Education)
 * renders through: name + year on a baseline, a description line,
 * optional outcome bullets, and an optional meta line (tech stack,
 * coursework, etc). A hairline divider trails every row but the last.
 */
export default function ListRow({ name, sub, year, description, bullets, meta }) {
  return (
    <Row>
      <Top>
        <Name>
          {name}
          {sub && <Sub>{sub}</Sub>}
        </Name>
        {year && <Year>{year}</Year>}
      </Top>
      {description && <Description>{description}</Description>}
      {bullets && bullets.length > 0 && (
        <Bullets>
          {bullets.map((b, i) => (
            <Bullet key={i}><RichText text={b} /></Bullet>
          ))}
        </Bullets>
      )}
      {meta && <Meta>{meta}</Meta>}
    </Row>
  );
}
