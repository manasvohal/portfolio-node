import styled from 'styled-components';

const Wrapper = styled.section`
  padding-top: var(--space-8);
  border-top: 1px solid var(--border);
  margin-top: var(--space-1);
`;

const Label = styled.h2`
  font-family: var(--sans);
  font-size: var(--fs-2xs);
  font-weight: var(--fw-bold);
  color: var(--accent);
  letter-spacing: 0.11em;
  text-transform: uppercase;
  margin-bottom: var(--space-6);
  padding-left: var(--space-3);
  border-left: 2px solid var(--accent);
`;

/** A page section with the standard hairline top border + uppercase label. */
export default function Section({ id, label, children }) {
  return (
    <Wrapper id={id} aria-labelledby={`${id}-label`}>
      <Label id={`${id}-label`}>{label}</Label>
      {children}
    </Wrapper>
  );
}
