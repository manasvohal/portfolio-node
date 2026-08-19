import styled from 'styled-components';
import { bp } from '../../theme';

const Container = styled.div`
  max-width: var(--content-width);
  margin: 0 auto;
  padding: 0 2rem;

  @media (max-width: ${bp.mobile}) {
    padding: 0 1.25rem;
  }
`;

export default Container;
