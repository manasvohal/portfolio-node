/**
 * Renders a plain-text string, turning **double-asterisk** spans into
 * <strong> tags. Lets content data files stay plain JS (no JSX) while
 * experience bullets can still bold a phrase inline.
 */
export default function RichText({ text }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? <strong key={i}>{part}</strong> : part
  );
}
