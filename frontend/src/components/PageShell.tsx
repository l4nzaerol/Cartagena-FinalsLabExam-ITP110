import type { ReactNode } from 'react';
import NavBar from './NavBar';

type Props = {
  children: ReactNode;
  hero?: ReactNode;
};

const PageShell = ({ children, hero }: Props) => {
  return (
    <div className="page-shell">
      <NavBar />
      {hero}
      <main>{children}</main>
      <footer style={{ padding: '2.5rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
        <p style={{ margin: 0 }}>Built for the Sports Finals Lab Exam</p>
        <p style={{ margin: '0.5rem 0 0', fontWeight: 600, color: 'var(--accent-dark)' }}>Clarisse Sports — Volleyball Training Tracker</p>
      </footer>
    </div>
  );
};

export default PageShell;

