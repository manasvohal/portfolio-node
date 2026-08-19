/** An `<a>` that always opens off-site links safely, without repeating
 * target/rel on every call site. */
export default function ExternalLink({ href, children, ...rest }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
    </a>
  );
}
