import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <>
      <header
        className="app-navbar transition-all duration-300"
        style={{
          background: scrolled
            ? 'rgba(10, 13, 20, 0.92)'
            : 'rgba(10, 13, 20, 0.45)',
          borderBottomColor: scrolled
            ? 'rgba(255, 255, 255, 0.08)'
            : 'rgba(255, 255, 255, 0.04)',
        }}
      >
        <div className="navbar-inner">
          {/* Editorial Monogram Brand */}
          <Link
            to="/"
            className="flex items-center gap-1.5 group no-underline select-none"
            aria-label="Ayush Ranjan Home"
          >
            <span className="font-serif text-2xl font-bold tracking-tight text-text-primary group-hover:text-white transition-colors">
              AR
            </span>
            <span className="font-serif italic text-2xl font-semibold text-orange-500 -ml-0.5 group-hover:translate-x-0.5 transition-transform">
              /
            </span>
            <span className="hidden xl:inline-block ml-2 font-mono text-[11px] uppercase tracking-[0.18em] text-text-muted group-hover:text-text-secondary transition-colors">
              Ayush Ranjan
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="nav-links" aria-label="Main navigation">
            {navItems.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `nav-link text-[0.875rem] font-heading tracking-wide${isActive ? ' active' : ''}`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Right CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="https://drive.google.com/file/d/1tjgxUFURSr810KxEh1UHk4qk797H-WDI/view?usp=drive_link"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-white/15 bg-white/[0.04] hover:border-orange-500/60 hover:bg-orange-500/10 text-text-primary text-xs font-heading font-semibold tracking-wide transition-all duration-200"
            >
              Resume
              <ArrowUpRight size={14} className="text-orange-400" />
            </Link>
          </div>

          {/* Hamburger (Mobile Only) */}
          <button
            className="hamburger-btn show-mobile-flex"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`} role="dialog" aria-modal="true">
        {navItems.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `mobile-nav-link${isActive ? ' active' : ''}`
            }
          >
            {label}
          </NavLink>
        ))}
        <Link
          to="https://drive.google.com/file/d/1tjgxUFURSr810KxEh1UHk4qk797H-WDI/view?usp=drive_link"
          className="btn btn-primary mt-6 self-stretch justify-center min-h-[44px]"
        >
          Resume
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </>
  );
}
