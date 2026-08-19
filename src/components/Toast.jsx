import styled, { keyframes } from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck } from '@fortawesome/free-solid-svg-icons';

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const ToastEl = styled.div`
  position: fixed; bottom: 1.75rem; right: 1.75rem; z-index: 100;
  background: var(--text);
  color: #fff;
  padding: 0.6rem 1rem;
  border-radius: var(--radius-md);
  font-size: var(--fs-sm);
  font-weight: var(--fw-medium);
  display: flex; align-items: center; gap: 0.4rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.14);
  animation: ${fadeUp} 0.2s ease both;
`;

export default function Toast({ message }) {
  if (!message) return null;
  return (
    <ToastEl role="status">
      <FontAwesomeIcon icon={faCheck} size="xs" /> {message}
    </ToastEl>
  );
}
