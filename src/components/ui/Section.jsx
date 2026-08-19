import styled from 'styled-components';
import SectionLabel from './SectionLabel';

const Wrapper = styled.section`
  margin-top: var(--space-section-gap);
`;

const Content = styled.div`
  margin-top: var(--space-block);
`;

/** A page section: uppercase label, ~44px of air, then content. ~96px
 * of margin above separates it from whatever came before. */
export default function Section({ id, label, children }) {
  return (
    <Wrapper id={id} aria-labelledby={`${id}-label`}>
      <SectionLabel id={`${id}-label`}>{label}</SectionLabel>
      <Content>{children}</Content>
    </Wrapper>
  );
}
