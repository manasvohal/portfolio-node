import styled from 'styled-components';
import { bp } from '../../theme';

/** The single column everything on the page lives inside — nav, hero,
 * every section share this exact left/right edge. */
const Container = styled.div`
  max-width: var(--content-width);
  margin: 0 auto;

  @media (max-width: ${bp.mobile}) {
    padding: 0 var(--space-mobile-pad);
  }
`;

export default Container;
