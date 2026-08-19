import styled from 'styled-components';

const Label = styled.h2`
  font-size: var(--fs-label);
  font-weight: var(--fw-medium);
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.12em;
`;

export default function SectionLabel({ id, children }) {
  return <Label id={id}>{children}</Label>;
}
