import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

/**
 * ProjectCard
 * variant: 'featured' | 'small'
 */
export default function ProjectCard({ project, variant = 'featured' }) {
  const {
    slug,
    id,
    name,
    tagline,
    category,
    categories = [],
    tech = [],
    metrics = [],
    shortDesc,
    status,
    links = [],
  } = project;
  const caseStudyPath = `/projects/${slug || id}`;
  const displayCategory = category || (categories.length > 0 ? categories.join(' · ') : '');

  const renderStatusBadge = () => {
    if (!status) return null;
    const normalized = status.toLowerCase();

    const badgeMap = {
      production: {
        border: 'rgba(74, 222, 128, 0.35)',
        bg: 'rgba(74, 222, 128, 0.08)',
        color: '#4ADE80',
        dot: true,
        label: 'Production',
      },
      completed: {
        border: 'rgba(96, 165, 250, 0.35)',
        bg: 'rgba(96, 165, 250, 0.08)',
        color: '#93C5FD',
        dot: false,
        label: 'Completed',
      },
      ongoing: {
        border: 'rgba(212, 168, 83, 0.35)',
        bg: 'rgba(212, 168, 83, 0.08)',
        color: '#F3D08A',
        dot: true,
        label: 'Currently Building',
      },
      'currently building': {
        border: 'rgba(212, 168, 83, 0.35)',
        bg: 'rgba(212, 168, 83, 0.08)',
        color: '#F3D08A',
        dot: true,
        label: 'Currently Building',
      },
      archived: {
        border: 'rgba(156, 163, 175, 0.3)',
        bg: 'rgba(156, 163, 175, 0.08)',
        color: '#9CA3AF',
        dot: false,
        label: 'Archived',
      },
      freelance: {
        border: 'rgba(249, 115, 22, 0.35)',
        bg: 'rgba(249, 115, 22, 0.1)',
        color: '#FB923C',
        dot: false,
        label: 'Client / Freelance',
      },
    };

    const style = badgeMap[normalized] || {
      border: 'rgba(255,255,255,0.15)',
      bg: 'rgba(255,255,255,0.05)',
      color: '#A3ACBF',
      dot: false,
      label: status,
    };

    return (
      <span
        className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border"
        style={{
          borderColor: style.border,
          backgroundColor: style.bg,
          color: style.color,
        }}
      >
        {style.dot && (
          <span
            className="w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ backgroundColor: style.color }}
          />
        )}
        {style.label}
      </span>
    );
  };

  if (variant === 'small') {
    return (
      <Link
        to={caseStudyPath}
        className="group block rounded-2xl border border-white/[0.08] bg-[#111520] hover:bg-[#151A27] hover:border-orange-500/45 p-6 transition-all duration-200 hover:-translate-y-0.5 no-underline"
      >
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-text-muted">
            {displayCategory}
          </span>
          {renderStatusBadge()}
        </div>

        <h3 className="font-heading text-lg font-bold text-white group-hover:text-orange-300 transition-colors mb-1.5">
          {name}
        </h3>

        <p className="font-body text-sm text-text-secondary leading-relaxed mb-4">
          {tagline}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-5">
          {tech.slice(0, 4).map((t) => (
            <span key={t} className="tech-badge">
              {t}
            </span>
          ))}
          {tech.length > 4 && <span className="tech-badge">+{tech.length - 4}</span>}
        </div>

        <div className="inline-flex items-center gap-1.5 font-heading text-xs font-semibold text-orange-400 group-hover:text-orange-300">
          Explore Project
          <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
        </div>
      </Link>
    );
  }

  return (
    <div className="group rounded-2xl border border-white/[0.08] bg-gradient-to-br from-[#141826] via-[#111520] to-[#0D1018] hover:border-orange-500/45 transition-all duration-250 hover:-translate-y-1 flex flex-col h-full overflow-hidden shadow-[0_12px_36px_rgba(0,0,0,0.35)]">
      {/* Header */}
      <div className="p-6 pb-5 border-b border-white/[0.07]">
        <div className="flex items-center justify-between gap-2 flex-wrap mb-3.5 pr-8">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-orange-400">
            {displayCategory}
          </span>
          {renderStatusBadge()}
        </div>

        <h3 className="font-heading text-xl font-bold text-white group-hover:text-orange-300 transition-colors tracking-tight leading-snug mb-1.5">
          {name}
        </h3>

        <p className="font-body text-xs text-text-muted">{tagline}</p>
      </div>

      {/* Body */}
      <div className="p-6 flex-1 flex flex-col">
        {metrics.length > 0 && (
          <div className="flex flex-wrap gap-5 pb-4 mb-4 border-b border-white/[0.06]">
            {metrics.map(({ value, label }) => (
              <div key={label}>
                <div className="font-heading text-xl font-bold text-white leading-tight">
                  {value}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-text-muted mt-0.5">
                  {label}
                </div>
              </div>
            ))}
          </div>
        )}

        <p className="font-body text-sm text-text-secondary leading-relaxed mb-5 flex-1">
          {shortDesc}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-6">
          {tech.slice(0, 5).map((t) => (
            <span key={t} className="tech-badge">
              {t}
            </span>
          ))}
          {tech.length > 5 && <span className="tech-badge">+{tech.length - 5}</span>}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/[0.06]">
          <Link
            to={caseStudyPath}
            className="inline-flex items-center gap-2 font-heading text-sm font-semibold text-orange-400 hover:text-orange-300 transition-colors"
          >
            Explore Project
            <ArrowUpRight size={15} />
          </Link>

          {links.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {links.map((item) => (
                <a
                  key={item.label}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md border border-white/12 bg-white/[0.04] hover:border-orange-500/50 hover:text-orange-300 text-text-secondary transition-colors inline-flex items-center gap-1"
                >
                  {item.label}
                  <ArrowUpRight size={11} />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
