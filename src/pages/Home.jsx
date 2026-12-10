import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Calendar, Mail, Check, Award, Briefcase } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import HeroEditorial from '../components/HeroEditorial';
import SelectedWork from '../components/SelectedWork';
import ScrollRail from '../components/ScrollRail';
import { HexagonBackground } from '../components/HexagonBackground';

import ctaHorizonImg from '../assets/cta-horizon.jpg';
import technicheLogo from './experience/Techniche/image.png';
import pimsLogo from './experience/PIMS/logo.png';
import appMgmtLogo from './experience/AppMgmt/logo.jpg';
import lotusLogo from './experience/LotusTraders/lotusTraders.png';
import nssLogo from './experience/NSS/logo.png';
import udgamLogo from './experience/Udgam/logo.png';

gsap.registerPlugin(ScrollTrigger);

/* ── 1. Internship & Professional Engineering Experience ── */
const internshipAndWork = [
  {
    id: 'app-mgmt',
    badge: 'Internship',
    period: 'Full-Stack & App Developer Intern',
    title: 'Jan Sambad Assam (Civic Grievance Portal)',
    summary:
      'Built the public Next.js civic grievance portal (35 Assam districts, 12 categories) and companion Flutter mobile app with district-level verification, real-time tracking, and FCM alerts.',
    tags: ['Next.js', 'TypeScript', 'Flutter', 'Firebase', 'Prisma'],
    logo: appMgmtLogo,
    path: '/experience/application-management',
    active: true,
  },
  {
    id: 'pims',
    badge: 'Production Deployment',
    period: 'Flutter & Full-Stack Developer',
    title: 'PIMS / Ease Exit',
    summary:
      'Engineered a 5-stage hostel leave management system (Student → Parent → Warden → QR Pass → Gate Guard) with HMAC-signed QR verification serving 2,000+ active student downloads.',
    tags: ['Flutter', 'Node.js', 'MongoDB', 'JWT', 'FCM'],
    logo: pimsLogo,
    path: '/experience/pims',
    active: false,
  },
  {
    id: 'lotus',
    badge: 'Client Contract',
    period: 'Web Developer',
    title: 'Lotus Traders Machinery',
    summary:
      'Designed and deployed a B2B construction machinery catalogue (150+ products across 8 categories) and enquiry routing platform from scratch using Next.js ISR & MongoDB.',
    tags: ['Next.js', 'React', 'TypeScript', 'MongoDB'],
    logo: lotusLogo,
    path: '/experience/lotus-traders',
    active: false,
  },
  {
    id: 'techniche-devops',
    badge: 'Production Infrastructure',
    period: 'Infrastructure & Lead DevOps',
    title: 'Techniche Platform Ecosystem',
    summary:
      'Managed AWS EC2 instances, Nginx reverse-proxy caching (95%+ cached traffic), SSL, and GitHub Actions CI/CD pipelines serving 81K+ visitors and 2.3M+ requests.',
    tags: ['AWS EC2', 'Nginx', 'Docker', 'CI/CD'],
    logo: technicheLogo,
    path: '/experience/techniche',
    active: true,
  },
];

/* ── 2. Campus Leadership & Societies ── */
const leadershipRoles = [
  {
    id: 'techniche-lead',
    organization: 'Techniche, IIT Guwahati',
    roles: [
      { title: 'DevOps Head', duration: 'Nov 2025 – Present' },
      { title: 'Core Team, DevOps', duration: 'Nov 2024 – Nov 2025' },
    ],
    summary:
      'Leading infrastructure strategy, cluster reliability, Android app releases, and automated deployments for IITG’s annual techno-management festival.',
    logo: technicheLogo,
    path: '/experience/techniche',
  },
  {
    id: 'ccd',
    organization: 'Centre for Career Development (CCD), IITG',
    roles: [{ title: 'Student Coordinator', duration: 'Mar 2025 – Present' }],
    summary:
      'Coordinating campus placement & internship drives, technical operations, and recruiter logistics for IIT Guwahati.',
    logo: null,
    path: '/experience',
  },
  {
    id: 'nss',
    organization: 'NSS Cell, IIT Guwahati',
    roles: [{ title: 'Web Developer', duration: 'Feb 2025 – Aug 2026' }],
    summary:
      'Single-handedly designed and built the official NSS IITG portal with a serverless Google Sheets API + Apps Script work-hour lookup engine.',
    logo: nssLogo,
    path: '/experience/nss',
  },
  {
    id: 'udgam',
    organization: 'Udgam, IIT Guwahati',
    roles: [{ title: 'Manager (PMx & Encode)', duration: 'Oct 2024 – Feb 2025' }],
    summary:
      'Managed platform features, interactive web flows, and event operations for E-Cell IIT Guwahati’s flagship entrepreneurship summit.',
    logo: udgamLogo,
    path: '/experience/udgam',
  },
  {
    id: 'hostel-tech',
    organization: 'Hostel Technical Board, IIT Guwahati',
    roles: [{ title: 'Associate Technical Secretary', duration: 'Hostel Technical Council' }],
    summary:
      'Led hostel participation in Kriti, the annual inter-hostel technical competition across 15+ problem statements competing among 13 hostels.',
    logo: null,
    path: '/experience',
  },
];

const coreTools = [
  {
    name: 'React',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  },
  {
    name: 'Next.js',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg',
    invertDark: true,
  },
  {
    name: 'Flutter',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg',
  },
  {
    name: 'Node.js',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  },
  {
    name: 'Go',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original-wordmark.svg',
  },
  {
    name: 'TypeScript',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
  },
  {
    name: 'MongoDB',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
  },
  {
    name: 'PostgreSQL',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
  },
  {
    name: 'Redis',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg',
  },
  {
    name: 'Docker',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
  },
  {
    name: 'AWS',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg',
  },
  {
    name: 'Nginx',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg',
  },
];

export default function Home() {
  const containerRef = useRef(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const revealElements = containerRef.current.querySelectorAll('.reveal-el');
      revealElements.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('ashshandilya4@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  return (
    <div ref={containerRef} className="bg-[#0A0D14] relative overflow-x-clip text-text-primary">
      <ScrollRail />
      <HeroEditorial />
      <SelectedWork />
      <section
        id="experience"
        className="py-20 sm:py-28 bg-[#0D111A] border-t border-white/[0.06] text-text-primary relative overflow-hidden"
      >
        {/* Subtle Topographic Contour Accent */}
        <svg
          className="absolute right-0 top-0 w-[340px] h-[220px] pointer-events-none opacity-[0.14] text-orange-500"
          viewBox="0 0 340 220"
          fill="none"
          aria-hidden="true"
        >
          <path d="M40 0 C120 80, 220 30, 340 120" stroke="currentColor" strokeWidth="1.2" />
          <path d="M80 0 C150 95, 250 55, 340 155" stroke="currentColor" strokeWidth="1" />
          <path d="M120 0 C180 110, 275 80, 340 190" stroke="currentColor" strokeWidth="0.8" />
        </svg>

        <div className="container-site relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left Column: Narrative & CTA */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 reveal-el">
              <span className="section-eyebrow">Work &amp; Internships</span>

              <h2 className="font-serif font-bold text-4xl sm:text-5xl text-white tracking-[-0.025em] leading-[1.06] mb-5">
                Experience
                <br />
                &amp; Internships
              </h2>

              <p className="font-body text-sm sm:text-base text-text-secondary leading-relaxed max-w-sm mb-8">
                Production deployments, internships, and client engineering engagements built for
                real users and operational reliability.
              </p>

              <Link
                to="/experience"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/15 bg-white/[0.04] hover:border-orange-500/60 hover:bg-white/[0.08] text-white font-heading text-sm font-semibold transition-all duration-200"
              >
                View Full Experience
                <ArrowUpRight size={15} className="text-orange-400" />
              </Link>
            </div>

            {/* Right Column: Vertical Timeline */}
            <div className="lg:col-span-7 relative pl-7 sm:pl-9 reveal-el">
              {/* Vertical Orange Line */}
              <div
                className="absolute left-[9px] top-4 bottom-4 w-[1.5px] bg-gradient-to-b from-orange-500 via-orange-500/40 to-orange-500/10"
                aria-hidden="true"
              />

              <div className="space-y-6">
                {internshipAndWork.map((item) => (
                  <div key={item.id} className="relative group">
                    {/* Timeline Node Dot */}
                    <span
                      className={`absolute -left-[25px] sm:-left-[33px] top-5 w-3.5 h-3.5 rounded-full border-2 border-orange-500 flex items-center justify-center transition-transform duration-200 group-hover:scale-110 ${
                        item.active ? 'bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.65)]' : 'bg-[#0D111A]'
                      }`}
                      aria-hidden="true"
                    >
                      {item.active && <span className="w-1.5 h-1.5 rounded-full bg-[#0D111A]" />}
                    </span>

                    <Link
                      to={item.path}
                      className="flex items-start gap-4 sm:gap-5 p-5 rounded-2xl bg-[#131722]/85 hover:bg-[#171C2A] border border-white/[0.08] hover:border-orange-500/45 transition-all duration-200 no-underline"
                    >
                      {/* Square Logo Box */}
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-white/[0.07] border border-white/12 flex items-center justify-center p-1.5 shrink-0 overflow-hidden">
                        {item.logo ? (
                          <img
                            src={item.logo}
                            alt={item.title}
                            className="w-full h-full object-contain rounded-lg"
                          />
                        ) : (
                          <Briefcase className="w-6 h-6 text-orange-400" />
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-orange-500/15 text-orange-400 border border-orange-500/25">
                            {item.badge}
                          </span>
                          <span className="font-mono text-[11px] text-text-muted">
                            {item.period}
                          </span>
                        </div>

                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-heading text-base sm:text-[1.08rem] font-bold text-white group-hover:text-orange-300 transition-colors leading-snug">
                            {item.title}
                          </h3>
                          <ArrowUpRight
                            size={15}
                            className="text-text-muted group-hover:text-orange-400 shrink-0 mt-0.5 opacity-70 group-hover:opacity-100 transition-all"
                          />
                        </div>

                        <p className="font-body text-xs sm:text-sm text-text-secondary leading-relaxed mt-1.5 mb-3">
                          {item.summary}
                        </p>

                        <div className="flex flex-wrap gap-1.5">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="font-mono text-[10px] text-text-secondary bg-white/[0.04] border border-white/10 px-2 py-0.5 rounded"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          3B. LEADERSHIP & CAMPUS ROLES (SEPARATE SECTION)
      ══════════════════════════════════════════════════ */}
      <section
        id="leadership"
        className="py-20 sm:py-24 bg-[#10141E] border-y border-white/[0.06] relative overflow-hidden"
      >
        <div className="container-site relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 reveal-el">
            <div className="lg:col-span-6">
              <span className="section-eyebrow">Campus &amp; Societies</span>
              <h2 className="font-serif font-bold text-3xl sm:text-5xl text-white tracking-[-0.025em] leading-[1.06]">
                Leadership &amp; Community
              </h2>
            </div>
            <div className="lg:col-span-6 lg:text-right">
              <p className="font-body text-sm sm:text-base text-text-secondary leading-relaxed max-w-md lg:ml-auto">
                Technical leadership, campus coordination, and student initiatives at IIT Guwahati.
              </p>
            </div>
          </div>

          {/* Structured Leadership Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 reveal-el">
            {leadershipRoles.map((item) => (
              <Link
                key={item.id}
                to={item.path}
                className="group rounded-2xl bg-[#151A27] border border-white/[0.08] hover:border-orange-500/45 p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 no-underline"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-white/[0.07] border border-white/12 flex items-center justify-center p-1.5 shrink-0 overflow-hidden">
                      {item.logo ? (
                        <img
                          src={item.logo}
                          alt={item.organization}
                          className="w-full h-full object-contain rounded-lg"
                        />
                      ) : (
                        <Award className="w-5 h-5 text-orange-400" />
                      )}
                    </div>
                    <ArrowUpRight
                      size={16}
                      className="text-text-muted group-hover:text-orange-400 transition-colors shrink-0 mt-1"
                    />
                  </div>

                  <h3 className="font-heading text-base font-bold text-white group-hover:text-orange-300 transition-colors leading-snug mb-3">
                    {item.organization}
                  </h3>

                  <div className="space-y-1.5 mb-4">
                    {item.roles.map((r) => (
                      <div
                        key={r.title}
                        className="flex flex-wrap items-center justify-between gap-1 text-xs"
                      >
                        <span className="font-heading font-semibold text-orange-400">
                          {r.title}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-text-muted">
                          <Calendar size={10} />
                          {r.duration}
                        </span>
                      </div>
                    ))}
                  </div>

                  <p className="font-body text-xs sm:text-sm text-text-secondary leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          4. TECH STACK ("TOOLS I USE") + INTERACTIVE HEXAGON GRID
      ══════════════════════════════════════════════════ */}
      <section id="tech-stack" className="pt-20 sm:pt-24 bg-[#0A0D14] relative overflow-hidden">
        {/* Subtle Curved Orbital Line */}
        <svg
          className="hidden md:block absolute left-0 top-6 w-[280px] h-[180px] pointer-events-none opacity-25"
          viewBox="0 0 280 180"
          fill="none"
          aria-hidden="true"
        >
          <path d="M-20 20 C 110 35, 190 95, 240 180" stroke="#F97316" strokeWidth="1" />
        </svg>

        <div className="container-site relative z-10 pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12 reveal-el">
            <div className="lg:col-span-5">
              <span className="section-eyebrow">Tech Stack</span>
              <h2 className="font-serif font-bold text-4xl sm:text-5xl text-white tracking-[-0.025em]">
                Tools I Use
              </h2>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <p className="font-body text-sm sm:text-base text-text-secondary leading-relaxed max-w-lg">
                A practical stack I use to architect, deploy, and scale full-stack products,
                mobile apps, and cloud infrastructure.
              </p>

              {/* Icon Tiles Grid */}
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                {coreTools.map((tool) => (
                  <div
                    key={tool.name}
                    className="group rounded-xl bg-[#111520] border border-white/10 hover:border-orange-500/45 hover:bg-[#171C2A] p-3.5 flex flex-col items-center justify-center gap-2.5 transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <img
                      src={tool.icon}
                      alt={tool.name}
                      className={`w-7 h-7 object-contain transition-transform duration-200 group-hover:scale-110 ${
                        tool.invertDark ? 'invert brightness-200' : ''
                      }`}
                      loading="lazy"
                    />
                    <span className="font-body text-[11px] font-medium text-text-secondary group-hover:text-white transition-colors text-center">
                      {tool.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Preserved Interactive HexagonBackground Section */}
        <div className="skills-section-container relative overflow-hidden min-h-[340px] border-t border-b border-white/[0.08]">
          <HexagonBackground />
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0A0D14]/80 border border-white/10 backdrop-blur-md font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8CFD0B]" />
              Interactive Tech Matrix · Hover Hexagons
            </span>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          5. CLOSING CTA ("LET'S BUILD TOGETHER")
      ══════════════════════════════════════════════════ */}
      <section
        id="contact"
        className="relative min-h-[420px] sm:min-h-[480px] flex items-center overflow-hidden bg-[#0A0D14] py-20 sm:py-24"
      >
        {/* Atmospheric Dusk Horizon Backdrop */}
        <div className="absolute inset-0 z-0 pointer-events-none select-none">
          <img
            src={ctaHorizonImg}
            alt="Silhouette overlooking misty mountains at dusk"
            className="w-full h-full object-cover object-left sm:object-center opacity-85"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(10,13,20,0.12) 0%, rgba(10,13,20,0.68) 44%, #0A0D14 72%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, #0A0D14 0%, transparent 20%, transparent 80%, #07090E 100%)',
            }}
          />
        </div>

        {/* Viewfinder Corner Framing Brackets */}
        <div className="container-site relative z-10">
          <div className="relative py-8 sm:py-10">
            <span
              className="hidden md:block absolute top-0 left-0 w-7 h-7 border-t border-l border-white/35 pointer-events-none"
              aria-hidden="true"
            />
            <span
              className="hidden md:block absolute bottom-0 right-0 w-7 h-7 border-b border-r border-white/35 pointer-events-none"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="hidden lg:block lg:col-span-6" />

              <div className="lg:col-span-6 reveal-el">
                <span className="section-eyebrow">Let&apos;s Build Together</span>

                <h2 className="font-serif font-bold text-3xl sm:text-5xl text-white tracking-[-0.025em] leading-[1.08] mb-4">
                  Got an idea or
                  <br />a project in mind?
                </h2>

                <p className="font-body text-sm sm:text-base text-text-secondary leading-relaxed max-w-md mb-8">
                  I&apos;m always open to interesting opportunities, backend &amp; DevOps roles,
                  collaborations, and conversations.
                </p>

                <div className="flex flex-wrap items-center gap-3.5">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-400 text-[#0A0D14] font-heading font-bold text-sm px-6 py-3 rounded-lg transition-all duration-200 hover:-translate-y-0.5 shadow-[0_8px_24px_rgba(249,115,22,0.28)]"
                  >
                    Let&apos;s Connect
                    <ArrowUpRight size={16} strokeWidth={2.5} />
                  </Link>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2.5 border border-white/20 bg-[#0A0D14]/75 backdrop-blur-md hover:border-orange-500/60 text-white font-mono text-xs sm:text-sm px-4 py-3 rounded-lg transition-all duration-200 cursor-pointer"
                    title="Click to copy email"
                  >
                    {copiedEmail ? (
                      <>
                        <Check size={15} className="text-emerald-400" />
                        <span className="text-emerald-300">Copied: ashshandilya4@gmail.com</span>
                      </>
                    ) : (
                      <>
                        <Mail size={15} className="text-orange-400" />
                        <span>ashshandilya4@gmail.com</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
