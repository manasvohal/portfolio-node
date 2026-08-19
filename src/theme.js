// Breakpoints live here (not as CSS custom properties) because
// `@media (max-width: var(--x))` isn't valid CSS — media queries can't
// consume custom properties, so styled-components need literal values.
// This is the one place that literal is written; every component
// interpolates from here instead of hardcoding its own.
export const bp = {
  // Primary collapse point: nav, hero grid, skills grid, container gutter.
  mobile: '640px',
  // Secondary, tighter point: stats strip to 2 columns, hero photo shrink.
  small: '480px',
};
