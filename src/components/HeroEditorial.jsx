import React from 'react';
import { ArrowUpRight, Github, Code2, Users, Trophy, GraduationCap } from 'lucide-react';
import iitgHeroImg from '../assets/iitg-hero.jpg';

const heroStats = [
  {
    icon: Code2,
    value: '11+',
    label: 'Projects Built',
  },
  {
    icon: Users,
    value: '81K+',
    label: 'Platform Visitors',
  },
  {
    icon: Trophy,
    value: '6+',
    label: 'Leadership & Eng Roles',
  },
  {
    icon: GraduationCap,
    value: 'IITG',
    label: 'B.Tech (2023–2027)',
  },
];

export default function HeroEditorial() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] lg:min-h-[760px] flex flex-col justify-end overflow-hidden bg-[#0A0D14] pt-28 pb-12 sm:pb-16"
    >
      {/* ── Atmospheric Campus Backdrop ── */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none">
        <img
          src={iitgHeroImg}
          alt="IIT Guwahati Administrative Building at twilight"
          className="w-full h-full object-cover object-[62%_68%] sm:object-[center_64%] opacity-85"
        />
        {/* Left-to-right readability scrim */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #0A0D14 0%, rgba(10,13,20,0.92) 32%, rgba(10,13,20,0.52) 60%, rgba(10,13,20,0.22) 100%)',
          }}
        />
        {/* Top navbar contrast scrim */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(10,13,20,0.8) 0%, rgba(10,13,20,0.22) 26%, rgba(10,13,20,0) 52%)',
          }}
        />
        {/* Bottom transition scrim */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(0deg, #0A0D14 0%, rgba(10,13,20,0.72) 18%, rgba(10,13,20,0) 48%)',
          }}
        />
      </div>

      {/* ── Subtle Orbital Orange Arc Accent ── */}
      <svg
        className="hidden md:block absolute left-[24%] lg:left-[28%] top-[8%] w-[520px] h-[520px] pointer-events-none z-10 opacity-50"
        viewBox="0 0 520 520"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M 380 40 A 240 240 0 0 0 85 370"
          stroke="url(#heroArcGrad)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="heroArcGrad" x1="380" y1="40" x2="85" y2="370" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F97316" stopOpacity="0.65" />
            <stop offset="65%" stopColor="#FB923C" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* ── Handwritten Campus Callout ── */}
      <div
        className="hidden lg:flex flex-col items-center absolute right-[20%] xl:right-[24%] top-[44%] z-10 pointer-events-none select-none"
        aria-hidden="true"
      >
        <span className="font-hand text-xl text-white/75 tracking-wide -rotate-6">
          IIT Guwahati
        </span>
        <svg width="36" height="44" viewBox="0 0 36 44" fill="none" className="mt-0.5 text-white/60">
          <path
            d="M12 2 C 8 18, 16 28, 26 39"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M20 38 L27 40 L25 33"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* ── Main Hero Content ── */}
      <div className="container-site relative z-20 my-auto pt-8">
        <div className="max-w-2xl">
          {/* Monospace Kicker */}
          <div className="font-mono text-xs sm:text-sm text-text-secondary tracking-wide mb-4 flex items-center gap-2">
            <span className="text-orange-500 font-semibold">&gt;</span>
            <span>hello, I&apos;m</span>
          </div>

          {/* Editorial Serif Headline */}
          <h1 className="font-serif font-bold text-[3.15rem] sm:text-[4.25rem] lg:text-[5rem] leading-[0.98] tracking-[-0.025em] text-white mb-5 drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
            Ayush
            <br />
            Ranjan{' '}
          </h1>

          {/* Subtitle */}
          <p className="font-heading text-base sm:text-lg font-medium text-white/90 tracking-tight mb-4">
            Software &amp; Systems Engineer <span className="text-orange-400 mx-1">·</span> Builder{' '}
            <span className="text-orange-400 mx-1">·</span> IIT Guwahati
          </p>

          {/* Concise Bio */}
          <p className="font-body text-sm sm:text-[0.98rem] text-text-secondary leading-relaxed max-w-[470px] mb-8">
            I build scalable, user-centric products and real-time systems, blending full-stack
            development, cloud infrastructure, and product thinking.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3.5 mb-12">
            <button
              type="button"
              onClick={() => scrollToSection('selected-work')}
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-400 text-[#0A0D14] font-heading font-bold text-sm px-6 py-3 rounded-lg transition-all duration-200 hover:-translate-y-0.5 shadow-[0_8px_26px_rgba(249,115,22,0.3)] cursor-pointer"
            >
              View My Work
              <ArrowUpRight size={16} strokeWidth={2.5} />
            </button>

            <a
              href="https://github.com/Ash469"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-white/20 bg-white/[0.06] backdrop-blur-md hover:border-orange-500/60 hover:bg-white/[0.1] text-white font-heading font-semibold text-sm px-5 py-3 rounded-lg transition-all duration-200 hover:-translate-y-0.5"
            >
              <Github size={16} />
              GitHub
            </a>
          </div>

          {/* Inline Metrics Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-6 pt-6 border-t border-white/10 max-w-xl">
            {heroStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="flex items-start gap-2.5">
                  <div className="mt-0.5 p-1.5 rounded-md bg-orange-500/10 border border-orange-500/20 text-orange-400 shrink-0">
                    <Icon size={15} />
                  </div>
                  <div>
                    <div className="font-heading font-bold text-lg sm:text-xl text-white leading-tight">
                      {stat.value}
                    </div>
                    <div className="font-body text-[11px] text-text-secondary leading-snug">
                      {stat.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
