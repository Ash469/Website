import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const links = [
    { label: 'Home', to: '/' },
    { label: 'Projects', to: '/projects' },
    { label: 'Experience', to: '/experience' },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ];

  const socials = [
    {
      label: 'GitHub',
      icon: <Github size={15} />,
      href: 'https://github.com/Ash469',
    },
    {
      label: 'LinkedIn',
      icon: <Linkedin size={15} />,
      href: 'https://www.linkedin.com/in/ayush-ranjan-9928192a9/',
    },
    {
      label: 'Email',
      icon: <Mail size={15} />,
      href: 'mailto:ashshandilya4@gmail.com',
    },
  ];

  return (
    <footer className="border-t border-white/[0.07] bg-[#07090E] py-12 relative z-10">
      <div className="container-site">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Brand */}
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-1 mb-3 no-underline">
              <span className="ml-2 font-heading text-base font-semibold text-text-primary">
                Ayush Ranjan
              </span>
            </Link>
            <p className="text-sm text-text-secondary leading-relaxed max-w-[300px]">
              Software &amp; Systems Engineer at IIT Guwahati. Building scalable backends, DevOps pipelines, and user-centric products.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <div className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-text-muted mb-4">
              Navigation
            </div>
            <nav className="flex flex-col gap-2.5" aria-label="Footer navigation">
              {links.map(({ label, to }) => (
                <Link
                  key={to}
                  to={to}
                  className="text-sm text-text-secondary hover:text-orange-400 no-underline transition-colors duration-200 w-fit"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Socials */}
          <div className="md:col-span-4">
            <div className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-text-muted mb-4">
              Connect
            </div>
            <div className="flex flex-col gap-3">
              {socials.map(({ label, icon, href }) => (
                <a
                  key={label}
                  href={href}
                  target={label !== 'Email' ? '_blank' : undefined}
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 text-sm text-text-secondary hover:text-orange-400 no-underline transition-colors duration-200 w-fit group"
                >
                  <span className="text-text-muted group-hover:text-orange-400 transition-colors">
                    {icon}
                  </span>
                  <span>{label}</span>
                  <ArrowUpRight size={13} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-mono text-xs text-text-muted">
            © {new Date().getFullYear()} Ayush Ranjan · IIT Guwahati
          </span>
          <span className="font-mono text-[11px] text-text-muted tracking-wider uppercase">
            Built with React, Tailwind &amp; GSAP
          </span>
        </div>
      </div>
    </footer>
  );
}
