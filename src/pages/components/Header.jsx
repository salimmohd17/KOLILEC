import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const links = [
  ['Home', '/'],
  ['About Us', '/about'],
  ['Programmes', '/programmes'],
  ['HINT Connect', '/hint'],
  ['Stories', '/stories'],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={scrolled ? 'site-header scrolled' : 'site-header'}>
      <div className="nav-wrap">
        <a href="/" className="brand" aria-label="KOLILEC home">
          <img
            className="brand-logo"
            src="/logo.png"
            alt="KOLILEC — An Informed Society for Sustainable Growth"
          />
        </a>
        <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          {links.map(([label, href]) => {
            const isActive = currentPath === href;
            return (
              <a
                key={href}
                href={href}
                className={isActive ? 'active' : ''}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            );
          })}
          <a
            className={currentPath === '/contact' ? 'nav-cta active' : 'nav-cta'}
            href="/contact"
            aria-current={currentPath === '/contact' ? 'page' : undefined}
            onClick={() => setOpen(false)}
          >
            Get in touch <ArrowUpRight size={15} />
          </a>
        </nav>
        <button
          className="menu-toggle"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
