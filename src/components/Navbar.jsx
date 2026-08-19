import { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { bp } from '../theme';

const sections = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
];

const Nav = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  flex-wrap: wrap;
  row-gap: 0.75rem;
`;

const Wordmark = styled.a`
  font-size: var(--fs-heading);
  font-weight: var(--fw-semibold);
  color: var(--text);
`;

const Links = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem var(--space-nav-link-gap);

  @media (max-width: ${bp.mobile}) {
    justify-content: flex-start;
  }
`;

const Link = styled.a`
  font-size: var(--fs-small);
  font-weight: var(--fw-regular);
  color: ${({ $active }) => ($active ? 'var(--text)' : 'var(--text-muted)')};
  min-height: 44px;
  display: flex;
  align-items: center;
  transition: color 150ms;
  &:hover { color: var(--text); }
`;

export default function Navbar() {
  const [active, setActive] = useState(null);
  const observer = useRef(null);
  const intersecting = useRef(new Set());

  useEffect(() => {
    const order = sections.map((s) => s.id);
    const els = order.map((id) => document.getElementById(id)).filter(Boolean);

    observer.current = new IntersectionObserver(
      (entries) => {
        // Recompute from scratch on every callback rather than only
        // reacting to entries that just became true — an entry firing
        // isIntersecting:false (section scrolled out of the band) has
        // to clear it too, or the last-active section gets stuck.
        entries.forEach((entry) => {
          if (entry.isIntersecting) intersecting.current.add(entry.target.id);
          else intersecting.current.delete(entry.target.id);
        });
        const current = order.find((id) => intersecting.current.has(id));
        setActive(current ?? null);
      },
      // Treat a section as "current" once it's crossed a line a third of
      // the way down the viewport, until it scrolls past the top third.
      { rootMargin: '-15% 0px -70% 0px', threshold: 0 }
    );

    els.forEach((el) => observer.current.observe(el));
    return () => observer.current?.disconnect();
  }, []);

  return (
    <Nav aria-label="Site navigation">
      <Wordmark href="#">mv.</Wordmark>
      <Links aria-label="Section navigation">
        {sections.map((s) => (
          <Link key={s.id} href={`#${s.id}`} $active={active === s.id}>
            {s.label}
          </Link>
        ))}
      </Links>
    </Nav>
  );
}
