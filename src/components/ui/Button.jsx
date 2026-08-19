import styled, { css } from 'styled-components';

const base = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  min-height: 44px;
  padding: 0.5rem 1.125rem;
  border-radius: var(--radius-md);
  font-size: var(--fs-sm);
  cursor: pointer;
  transition: background 150ms, border-color 150ms;
`;

const Primary = styled.a`
  ${base}
  background: var(--accent);
  color: #fff;
  border: 1px solid var(--accent);
  font-weight: var(--fw-semibold);
  letter-spacing: 0.01em;
  &:hover { background: #6e1e28; border-color: #6e1e28; }
`;

const Secondary = styled.a`
  ${base}
  background: var(--surface);
  color: var(--text);
  border: 1px solid var(--border);
  font-weight: var(--fw-medium);
  &:hover { background: var(--surface-alt); border-color: #c9c2b9; }
`;

/** Primary/secondary CTA button. Renders as `<a>` by default; pass
 * `as="button"` for actions like the clipboard-copy email button. */
export default function Button({ variant = 'secondary', children, ...rest }) {
  const Comp = variant === 'primary' ? Primary : Secondary;
  return <Comp {...rest}>{children}</Comp>;
}
