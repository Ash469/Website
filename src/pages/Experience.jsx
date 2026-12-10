import React from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  Award,
  ExternalLink,
  ArrowUpRight,
  CheckCircle2,
  Smartphone,
  Globe,
  Layers,
  FileText,
} from 'lucide-react';

import pimsLogo from './experience/PIMS/logo.png';
import lotusTradersLogo from './experience/LotusTraders/lotusTraders.png';
import appMgmtLogo from './experience/AppMgmt/logo.jpg';
import technicheLogo from './experience/Techniche/image.png';
import nssLogo from './experience/NSS/logo.png';
import udgamLogo from './experience/Udgam/logo.png';

import assamAppPdf from './experience/AppMgmt/Assam_app_intern.pdf?url';
import lotusTradersPdf from './experience/LotusTraders/certificate.pdf?url';

export default function Experience() {
  const professionalExperiences = [
    {
      id: 'lotus-traders',
      company: 'Lotus Traders Machinery',
      role: 'Web Developer',
      domain: 'Client Contract · Full-Stack Web',
      period: 'Client Deployment',
      pdf: lotusTradersPdf,
      logo: lotusTradersLogo,
      fallbackIcon: <Globe className="w-6 h-6 text-orange-400" />,
      path: '/experience/lotus-traders',
      description:
        'Engineered a B2B construction machinery catalogue & enquiry management platform from scratch for an active commercial client.',
      highlights: [
        'Built a 150+ product catalogue across 8 categories from paper specifications',
        'Implemented document reference relationship graph in MongoDB for product recommendations',
        'Next.js ISR integration for instant static page loads and search engine discoverability',
      ],
      tech: ['Next.js', 'React', 'TypeScript', 'MongoDB', 'Node.js', 'Tailwind CSS'],
    },
    {
      id: 'pims',
      company: 'PIMS / Ease Exit',
      role: 'Flutter & Full-Stack Developer',
      domain: 'Production Deployment · Mobile & Backend',
      period: '2,000+ Downloads',
      pdf: null,
      logo: pimsLogo,
      fallbackIcon: <Smartphone className="w-6 h-6 text-orange-400" />,
      path: '/experience/pims',
      description:
        'Designed and deployed a multi-stage hostel leave management and QR gate-verification mobile app used by over 2,000 students.',
      highlights: [
        'Created 5-stage state machine: Student → Parent → Warden → QR Pass → Gate Guard',
        'Built real-time push notification & email alert pipelines via FCM & Node.js REST API',
        'Time-bound signed QR token generation to prevent pass screenshot sharing at security',
      ],
      tech: ['Flutter', 'Dart', 'Node.js', 'MongoDB', 'Firebase', 'QR Scanning', 'FCM'],
    },
    {
      id: 'application-management',
      company: 'Jan Sambad Assam',
      role: 'Full-Stack & App Developer Intern',
      domain: 'Internship · Civic Tech Web & Mobile',
      period: 'Internship · Live Production',
      pdf: assamAppPdf,
      logo: appMgmtLogo,
      fallbackIcon: <Layers className="w-6 h-6 text-orange-400" />,
      path: '/experience/application-management',
      description:
        'Built the Jan Sambad Assam civic grievance redressal web portal (35 Assam districts, 12 issue categories) and companion Flutter mobile app for citizen submission, district verification, and live tracking.',
      highlights: [
        'Launched Next.js + TypeScript public web portal for citizen grievance intake & application status tracking',
        'Built companion Flutter mobile app with role-based Citizen & District Admin workflows',
        'Integrated verification gates, real-time status updates, and push/SMS notification pipelines',
      ],
      tech: ['Next.js', 'TypeScript', 'Flutter', 'Dart', 'Prisma', 'Firebase', 'Redis'],
    },
  ];

  const leadershipExperiences = [
    {
      organization: 'Techniche, IIT Guwahati',
      path: '/experience/techniche',
      logo: technicheLogo,
      roles: [
        { title: 'DevOps Head', duration: 'Nov 2025 – Present' },
        { title: 'Core Team, DevOps', duration: 'Nov 2024 – Nov 2025' },
      ],
      summary:
        'Overseeing complete infrastructure, AWS EC2 instances, Nginx proxy layers, CI/CD pipelines, and Android app deployments for IIT Guwahati’s technical festival.',
    },
    {
      organization: 'Centre for Career Development (CCD), IITG',
      path: '#',
      logo: null,
      roles: [{ title: 'Student Coordinator', duration: 'Mar 2025 – Present' }],
      summary:
        'Coordinating campus internship and placement operations, recruiter logistics, and technical support at IIT Guwahati.',
    },
    {
      organization: 'Hostel Technical Board, IIT Guwahati',
      path: '#',
      logo: null,
      roles: [{ title: 'Associate Technical Secretary', duration: 'Hostel Technical Council' }],
      summary:
        'Managed participation of the hostel in the annual inter-hostel technical competition across 15+ Problem Statements competing among 13 hostels.',
    },
    {
      organization: 'NSS Cell, IIT Guwahati',
      path: '/experience/nss',
      logo: nssLogo,
      roles: [{ title: 'Web Developer', duration: 'Feb 2025 – Aug 2026' }],
      summary:
        'Developed the official NSS website integrated with Google Sheets API to provide self-service work-hour lookups for students.',
    },
    {
      organization: 'Udgam, IIT Guwahati',
      path: '/experience/udgam',
      logo: udgamLogo,
      roles: [{ title: 'Manager (PMx & Encode)', duration: 'Oct 2024 – Feb 2025' }],
      summary:
        'Managed platform features, event listings, and interactive web flows for IIT Guwahati’s flagship entrepreneurship summit.',
    },
  ];

  return (
    <div className="pt-[72px] min-h-screen bg-[#0A0D14] text-text-primary relative overflow-x-clip">
      {/* Subtle Top Orbital Curve */}
      <svg
        className="hidden md:block absolute right-0 top-12 w-[360px] h-[220px] pointer-events-none opacity-25"
        viewBox="0 0 360 220"
        fill="none"
        aria-hidden="true"
      >
        <path d="M40 0 C140 90, 240 40, 360 150" stroke="#F97316" strokeWidth="1" />
      </svg>

      {/* Editorial Page Header */}
      <section className="border-b border-white/[0.07] py-14 sm:py-16 bg-gradient-to-b from-[#0E121D] to-[#0A0D14] relative z-10">
        <div className="container-site">
          <span className="section-eyebrow">Career &amp; Journey</span>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7">
              <h1 className="font-serif font-bold text-4xl sm:text-5xl lg:text-6xl text-white tracking-[-0.025em] leading-[1.03]">
                Experience &amp; Leadership{' '}
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="font-body text-sm sm:text-base text-text-secondary leading-relaxed">
                Verified internships, production software deployments, and technical leadership
                across IIT Guwahati.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 1: Internships & Professional Engagements ── */}
      <section className="py-16 bg-[#0D111A] border-b border-white/[0.06] relative z-10">
        <div className="container-site">
          <div className="flex items-center gap-3 mb-10">
            <div className="p-2.5 bg-orange-500/10 border border-orange-500/25 rounded-xl text-orange-400 shrink-0">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-orange-400 block">
                Work &amp; Internships
              </span>
              <h2 className="font-serif font-bold text-2xl sm:text-3xl text-white tracking-tight">
                Professional Experience
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {professionalExperiences.map((exp) => (
              <div
                key={exp.id}
                className="group rounded-2xl border border-white/[0.08] bg-[#131722]/90 hover:bg-[#171C2A] hover:border-orange-500/45 p-6 sm:p-8 transition-all duration-200 relative overflow-hidden"
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-5">
                  <div className="flex items-start gap-4 sm:gap-5">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-white/[0.07] border border-white/12 overflow-hidden flex items-center justify-center shrink-0 p-1.5">
                      {exp.logo ? (
                        <img
                          src={exp.logo}
                          alt={exp.company}
                          className="w-full h-full object-contain rounded-lg"
                        />
                      ) : (
                        exp.fallbackIcon
                      )}
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-orange-500/15 text-orange-400 border border-orange-500/25">
                          {exp.domain}
                        </span>
                        <span className="font-mono text-[11px] text-text-muted">{exp.period}</span>
                      </div>

                      <h3 className="font-heading text-xl sm:text-2xl font-bold text-white group-hover:text-orange-300 transition-colors">
                        {exp.company}
                      </h3>

                      <div className="font-body text-sm font-medium text-text-secondary mt-0.5">
                        {exp.role}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    {exp.pdf && (
                      <a
                        href={exp.pdf}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-xs font-mono font-semibold text-emerald-400 hover:bg-emerald-500/20 transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5" /> Contract / Offer PDF{' '}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    <Link
                      to={exp.path}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-orange-500 hover:bg-orange-400 text-[#0A0D14] text-xs font-heading font-bold transition-all"
                    >
                      View Case Study <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                <p className="font-body text-sm sm:text-base text-text-secondary mb-6 leading-relaxed max-w-3xl">
                  {exp.description}
                </p>

                <div className="bg-[#0A0D14]/65 border border-white/[0.06] rounded-xl p-4 sm:p-5 mb-5">
                  <div className="font-mono text-[10px] text-text-muted uppercase tracking-[0.14em] font-semibold mb-3">
                    Key Deliverables
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm font-body text-text-secondary">
                    {exp.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {exp.tech.map((t) => (
                    <span key={t} className="tech-badge">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Section 2: Campus Leadership & Societies ── */}
      <section className="py-16 bg-[#10141E] relative z-10">
        <div className="container-site">
          <div className="flex items-center gap-3 mb-10">
            <div className="p-2.5 bg-orange-500/10 border border-orange-500/25 rounded-xl text-orange-400 shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-orange-400 block">
                Campus &amp; Societies
              </span>
              <h2 className="font-serif font-bold text-2xl sm:text-3xl text-white tracking-tight">
                Leadership &amp; Community
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {leadershipExperiences.map((exp, idx) => (
              <div
                key={idx}
                className="group rounded-2xl border border-white/[0.08] bg-[#151A27] hover:border-orange-500/45 p-6 transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4 pb-3 border-b border-white/[0.06]">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-white/[0.07] border border-white/12 flex items-center justify-center p-1.5 shrink-0 overflow-hidden">
                        {exp.logo ? (
                          <img
                            src={exp.logo}
                            alt={exp.organization}
                            className="w-full h-full object-contain rounded-lg"
                          />
                        ) : (
                          <Award className="w-5 h-5 text-orange-400" />
                        )}
                      </div>
                      <h3 className="font-heading text-base font-bold text-white group-hover:text-orange-300 transition-colors leading-snug">
                        {exp.organization}
                      </h3>
                    </div>

                    {exp.path !== '#' && (
                      <Link
                        to={exp.path}
                        className="px-3 py-1 bg-orange-500/10 border border-orange-500/25 text-orange-400 hover:bg-orange-500/20 rounded-lg font-heading text-xs font-semibold inline-flex items-center gap-1 transition-colors shrink-0"
                      >
                        Details <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>

                  <div className="space-y-2 mb-4">
                    {exp.roles.map((role, rIdx) => (
                      <div
                        key={rIdx}
                        className="flex flex-wrap items-center justify-between text-xs font-heading gap-1"
                      >
                        <span className="font-semibold text-orange-400">{role.title}</span>
                        <span className="font-mono text-[10px] text-text-muted">{role.duration}</span>
                      </div>
                    ))}
                  </div>

                  <p className="font-body text-xs sm:text-sm text-text-secondary leading-relaxed">
                    {exp.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
