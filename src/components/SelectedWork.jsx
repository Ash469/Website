import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Footprints, Layers } from 'lucide-react';
import { projects } from '../data/projectsData';

import technicheLogo from '../pages/experience/Techniche/image.png';
import technicheScreen1 from '../pages/experience/Techniche/unnamed (1).png';
import technicheScreen2 from '../pages/experience/Techniche/unnamed (2).png';
import pimsLogo from '../pages/experience/PIMS/logo.png';
import pimsFlowImg from '../pages/projects/PIMS/easeExit.png';
import lotusLogo from '../pages/experience/LotusTraders/lotusTraders.png';
import lotusScreenImg from '../pages/experience/LotusTraders/ss1.png';
import schoolImg from '../pages/projects/SchoolMgmt/school.png';
import udgamLogo from '../pages/experience/Udgam/logo.png';

const featuredItems = [
  {
    id: 'techniche',
    title: 'Techniche Platform',
    description:
      "End-to-end event platform, AWS cloud infrastructure, and mobile app for IITG's annual techno-management fest, serving 81K+ visitors and 2.3M+ requests.",
    tags: ['AWS EC2', 'Nginx', 'Docker', 'Flutter', 'Node.js'],
    accentBg: 'from-[#16192B] via-[#131726] to-[#0D101B]',
    glowColor: 'rgba(139, 92, 246, 0.22)',
    logo: technicheLogo,
    visualType: 'phones',
    primaryImage: technicheScreen1,
    secondaryImage: technicheScreen2,
    metric: '81K+ Visitors',
  },
  {
    id: 'pims',
    title: 'PIMS / Ease Exit',
    description:
      'Multi-stage hostel leave management and HMAC-signed QR gate verification mobile app deployed in production for over 2,000 students.',
    tags: ['Flutter', 'Node.js', 'MongoDB', 'Firebase'],
    accentBg: 'from-[#121D26] via-[#101822] to-[#0B1018]',
    glowColor: 'rgba(56, 189, 248, 0.18)',
    logo: pimsLogo,
    visualType: 'browser',
    primaryImage: pimsFlowImg,
    metric: '2,000+ Downloads',
  },
  {
    id: 'lotus-traders',
    title: 'Lotus Traders Machinery',
    description:
      'Commercial B2B construction machinery catalogue and enquiry routing platform featuring 150+ products across 8 categories with Next.js ISR.',
    tags: ['Next.js', 'React', 'TypeScript', 'MongoDB'],
    accentBg: 'from-[#1E1714] via-[#171313] to-[#0E0F16]',
    glowColor: 'rgba(249, 115, 22, 0.2)',
    logo: lotusLogo,
    visualType: 'browser',
    primaryImage: lotusScreenImg,
    metric: '150+ Products',
  },
  {
    id: 'step-wars',
    title: 'Step Wars',
    description:
      'Real-time fitness battle game with native pedometer step tracking, 1v1 10-minute challenges, instant 300-step KO triggers, and monument badges.',
    tags: ['Flutter', 'Dart', 'Cloudinary', 'Step Sensors'],
    accentBg: 'from-[#101E19] via-[#111919] to-[#0C1018]',
    glowColor: 'rgba(74, 222, 128, 0.18)',
    logo: null,
    fallbackIcon: Footprints,
    visualType: 'phones',
    primaryImage: technicheScreen1,
    secondaryImage: technicheScreen2,
    metric: '1v1 Real-Time',
  },
  {
    id: 'school-management',
    title: 'School Management App',
    description:
      'Multi-role Flutter & Firebase mobile platform unifying 4 user personas across 7 academic and administrative modules with live Firestore sync.',
    tags: ['Flutter', 'Dart', 'Firestore', 'Firebase Auth'],
    accentBg: 'from-[#1A1625] via-[#141422] to-[#0C1018]',
    glowColor: 'rgba(168, 85, 247, 0.18)',
    logo: udgamLogo,
    visualType: 'browser',
    primaryImage: schoolImg,
    metric: '4 Roles · 7 Modules',
  },
];

export default function SelectedWork() {
  const [activeIndex, setActiveIndex] = useState(0);

  const total = featuredItems.length;
  const activeItem = featuredItems[activeIndex];
  const nextIndex = (activeIndex + 1) % total;
  const nextItem = featuredItems[nextIndex];

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);

  const activeProjectData = projects.find((p) => p.id === activeItem.id);
  const activeSlug = activeProjectData ? activeProjectData.slug : activeItem.id;
  const ActiveFallbackIcon = activeItem.fallbackIcon || Layers;
  const NextFallbackIcon = nextItem.fallbackIcon || Layers;

  return (
    <section id="selected-work" className="py-20 sm:py-28 bg-[#0A0D14] relative overflow-hidden">
      <div className="container-site">
        {/* ── Section Header Row ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
          <div className="lg:col-span-5">
            <span className="section-eyebrow">Featured Projects</span>
            <h2 className="font-serif font-bold text-4xl sm:text-5xl text-white tracking-[-0.025em] leading-[1.04]">
              Selected
              <br />
              Work
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="font-body text-sm sm:text-base text-text-secondary leading-relaxed max-w-md">
              A few impactful projects that I&apos;ve designed, built, and scaled — from large-scale
              event platforms to real-time mobile applications.
            </p>
          </div>

          <div className="lg:col-span-2 flex items-center lg:justify-end gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous project"
              className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.03] hover:border-orange-500/60 hover:bg-white/[0.08] text-text-secondary hover:text-white flex items-center justify-center transition-all cursor-pointer"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next project"
              className="w-10 h-10 rounded-full bg-orange-500 hover:bg-orange-400 text-[#0A0D14] flex items-center justify-center transition-all shadow-[0_6px_18px_rgba(249,115,22,0.35)] cursor-pointer"
            >
              <ArrowRight size={16} strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* ── Carousel Row: Active Spotlight Card + Next Card Peek ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Active Featured Project Card */}
          <div
            key={activeItem.id}
            className={`lg:col-span-9 rounded-2xl border border-white/10 bg-gradient-to-br ${activeItem.accentBg} relative overflow-hidden p-6 sm:p-8 lg:p-10 transition-all duration-300 shadow-[0_24px_60px_rgba(0,0,0,0.45)]`}
          >
            {/* Ambient radial glow */}
            <div
              className="absolute -right-20 -bottom-24 w-[420px] h-[420px] rounded-full blur-[90px] pointer-events-none"
              style={{ background: activeItem.glowColor }}
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
              {/* Left Info */}
              <div className="md:col-span-6 flex flex-col justify-between">
                <div>
                  {/* Logo + Title */}
                  <div className="flex items-center gap-3.5 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-white/[0.08] border border-white/15 flex items-center justify-center overflow-hidden p-1.5 shrink-0">
                      {activeItem.logo ? (
                        <img
                          src={activeItem.logo}
                          alt={activeItem.title}
                          className="w-full h-full object-contain rounded-lg"
                        />
                      ) : (
                        <ActiveFallbackIcon className="w-5 h-5 text-orange-400" />
                      )}
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-orange-400 block">
                        {activeItem.metric}
                      </span>
                      <h3 className="font-heading text-xl sm:text-2xl font-bold text-white tracking-tight">
                        {activeItem.title}
                      </h3>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="font-body text-sm text-text-secondary leading-relaxed mb-6">
                    {activeItem.description}
                  </p>

                  {/* Tech Pills */}
                  <div className="flex flex-wrap gap-2 mb-7">
                    {activeItem.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] text-white/80 bg-white/[0.06] border border-white/12 px-2.5 py-1 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Explore & External Links */}
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    to={`/projects/${activeSlug}`}
                    className="inline-flex items-center gap-2 font-heading text-sm font-semibold text-orange-400 hover:text-orange-300 transition-colors group"
                  >
                    Explore Project
                    <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                  </Link>

                  {activeProjectData?.links?.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2">
                      {activeProjectData.links.map((linkItem) => (
                        <a
                          key={linkItem.label}
                          href={linkItem.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[11px] text-white/80 hover:text-orange-300 bg-white/[0.05] border border-white/12 hover:border-orange-500/50 px-2.5 py-1 rounded-md transition-colors"
                        >
                          {linkItem.label}
                          <ArrowUpRight size={12} />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Right Mockup Visual */}
              <div className="md:col-span-6 flex items-center justify-center">
                {activeItem.visualType === 'phones' ? (
                  <div className="relative flex items-center justify-center w-full max-w-[340px] h-[250px] sm:h-[280px]">
                    {/* Back Phone */}
                    <div className="w-[138px] sm:w-[152px] h-[230px] sm:h-[260px] rounded-[24px] border-[3px] border-white/20 bg-[#0A0D14] overflow-hidden shadow-2xl translate-x-10 translate-y-2 rotate-[4deg] opacity-90">
                      <img
                        src={activeItem.secondaryImage}
                        alt={`${activeItem.title} secondary preview`}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    {/* Front Phone */}
                    <div className="w-[148px] sm:w-[164px] h-[245px] sm:h-[275px] rounded-[26px] border-[3px] border-white/30 bg-[#0A0D14] overflow-hidden shadow-[0_25px_50px_rgba(0,0,0,0.7)] -translate-x-10 -rotate-[4deg] relative z-10">
                      <img
                        src={activeItem.primaryImage}
                        alt={`${activeItem.title} primary preview`}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="w-full rounded-xl border border-white/15 bg-[#0A0D14]/90 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.65)]">
                    {/* Browser Chrome */}
                    <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/10 bg-white/[0.03]">
                      <span className="w-2 h-2 rounded-full bg-white/25" />
                      <span className="w-2 h-2 rounded-full bg-white/25" />
                      <span className="w-2 h-2 rounded-full bg-white/25" />
                      <span className="ml-2 font-mono text-[10px] text-text-muted truncate">
                        {activeItem.title}
                      </span>
                    </div>
                    <div className="aspect-[16/10] w-full overflow-hidden bg-white">
                      <img
                        src={activeItem.primaryImage}
                        alt={`${activeItem.title} preview`}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Peek Card (Next Project Preview) */}
          <button
            type="button"
            onClick={handleNext}
            className="hidden lg:flex lg:col-span-3 flex-col justify-between text-left rounded-2xl border border-white/10 bg-[#111520]/90 hover:border-orange-500/45 p-6 transition-all duration-300 group cursor-pointer relative overflow-hidden"
            aria-label={`Preview next project: ${nextItem.title}`}
          >
            <div
              className="absolute -right-12 -bottom-12 w-40 h-40 rounded-full blur-[60px] pointer-events-none opacity-70 group-hover:opacity-100 transition-opacity"
              style={{ background: nextItem.glowColor }}
              aria-hidden="true"
            />
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <div className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/12 flex items-center justify-center p-1.5 overflow-hidden">
                  {nextItem.logo ? (
                    <img
                      src={nextItem.logo}
                      alt={nextItem.title}
                      className="w-full h-full object-contain rounded-md"
                    />
                  ) : (
                    <NextFallbackIcon className="w-5 h-5 text-lime-400" />
                  )}
                </div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted group-hover:text-orange-400 transition-colors">
                  Up Next →
                </span>
              </div>

              <h3 className="font-heading text-lg font-bold text-white mb-2 group-hover:text-orange-300 transition-colors">
                {nextItem.title}
              </h3>
              <p className="font-body text-xs text-text-secondary leading-relaxed line-clamp-3">
                {nextItem.description}
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap gap-1.5 pt-6">
              {nextItem.tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[10px] text-text-secondary bg-white/[0.04] border border-white/10 px-2 py-0.5 rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
          </button>
        </div>

        {/* ── Bottom Pagination Dashes & All Projects Link ── */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="hidden sm:block w-36" />

          {/* Dashes */}
          <div className="flex items-center gap-2" role="tablist" aria-label="Featured projects">
            {featuredItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Show ${item.title}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-1 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeIndex
                    ? 'w-7 bg-orange-500'
                    : 'w-4 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>

          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-text-secondary hover:text-orange-400 transition-colors"
          >
            All {projects.length} Projects
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
