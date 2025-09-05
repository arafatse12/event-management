'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();
  const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <Link href={href} className={pathname === href ? 'active' : ''}>{children}</Link>
  );

  return (
    <header className="nav">
      <div className="row">
        <Link href="/"><strong>Event Management</strong></Link>
      </div>
      <nav className="row" style={{gap:12}}>
        <NavLink href="/">Home</NavLink>
        <NavLink href="/create">Create Event</NavLink>
        <NavLink href="/my-events">My Events</NavLink>
      </nav>
    </header>
  );
}
