import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Github, FileText, CheckCircle2 } from 'lucide-react';

export default function ExperienceLayout({
  title,
  subtitle,
  logoSrc,
  logoIcon,
  githubUrl,
  pdfUrl,
  pdfLabel = 'VIEW CONTRACT (PDF)',
  metrics = [],
  overviewParagraphs = [],
  capabilities = [],
  cards = [],
  techStack = [],
  architectureImg,
  galleryImages = [],
  children,
}) {
  return (
    <div className="pt-[72px] min-h-screen bg-[#0A0D14] text-text-primary">
      {/* ── Top Navigation & Hero Header ── */}
      <section className="case-study-hero">
        <div className="container-site">
          <Link
            to="/experience"
            className="inline-flex items-center gap-2 font-mono text-xs text-text-muted hover:text-orange-400 mb-7 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Experience
          </Link>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="flex items-start gap-5">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/[0.07] border border-white/15 p-2 flex items-center justify-center shrink-0">
                {logoSrc ? (
                  <img
                    src={logoSrc}
                    alt={title}
                    className="w-full h-full object-contain rounded-xl"
                  />
                ) : (
                  <div className="w-full h-full rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-400">
                    {logoIcon}
                  </div>
                )}
              </div>

              <div>
                <h1 className="font-serif font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-[-0.025em]">
                  {title}
                </h1>
                <p className="font-heading text-base sm:text-lg font-medium text-text-secondary mt-1.5">
                  {subtitle}
                </p>
              </div>
            </div>

            {/* Action Links */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-lg bg-orange-500 hover:bg-orange-400 text-[#0A0D14] font-heading text-xs font-bold tracking-wide inline-flex items-center gap-2 transition-all hover:-translate-y-0.5"
                >
                  GITHUB REPO <Github className="w-4 h-4" />
                </a>
              )}
              {pdfUrl && (
                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 font-mono text-xs font-semibold inline-flex items-center gap-2 transition-all hover:-translate-y-0.5"
                >
                  <FileText className="w-4 h-4" /> {pdfLabel}
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Key Scale Metrics ── */}
      {metrics.length > 0 && (
        <section className="py-10 border-b border-white/[0.06] bg-[#0D111A]">
          <div className="container-site">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {metrics.map((m, idx) => (
                <div
                  key={idx}
                  className="p-6 bg-[#131722] border border-white/[0.08] rounded-2xl"
                >
                  <div className="font-heading text-3xl font-bold text-orange-400 mb-1">
                    {m.value}
                  </div>
                  <div className="font-heading text-sm font-semibold text-white">{m.label}</div>
                  <div className="font-body text-xs text-text-muted mt-1">{m.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Main Content Body ── */}
      <section className="py-14">
        <div className="container-site space-y-14">
          {overviewParagraphs.length > 0 && (
            <div className="space-y-4 max-w-3xl">
              <span className="cs-section-label">Project Overview</span>
              <h2 className="cs-heading">Overview &amp; Summary</h2>
              <div className="text-text-secondary font-body leading-relaxed text-base space-y-4">
                {overviewParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          )}

          {children && <div className="space-y-12">{children}</div>}

          {galleryImages.length > 0 && (
            <div className="space-y-5">
              <span className="cs-section-label">Visual Showcase</span>
              <h2 className="cs-heading">Product Gallery &amp; Interfaces</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                {galleryImages.map((imgUrl, idx) => (
                  <div
                    key={idx}
                    className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-[#131722] hover:border-orange-500/40 transition-all duration-300"
                  >
                    <img
                      src={imgUrl}
                      alt={`Gallery Image ${idx + 1}`}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {capabilities.length > 0 && (
            <div className="bg-[#131722] border border-white/[0.08] rounded-2xl p-6 sm:p-8 space-y-5">
              <h2 className="font-serif text-2xl font-bold text-white border-b border-white/[0.07] pb-4">
                Key Contributions &amp; Deliverables
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
                {capabilities.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3.5 bg-[#0D111A] border border-white/[0.06] rounded-xl text-sm font-body text-text-secondary"
                  >
                    <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {cards.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {cards.map((card, idx) => (
                <div
                  key={idx}
                  className="bg-[#131722] border border-white/[0.08] rounded-2xl p-7 space-y-3.5"
                >
                  <div className="p-2.5 bg-orange-500/10 border border-orange-500/20 rounded-xl w-fit text-orange-400">
                    {card.icon}
                  </div>
                  <h3 className="font-heading text-lg font-bold text-white">{card.title}</h3>
                  <p className="font-body text-sm text-text-secondary leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          )}

          {architectureImg && (
            <div className="space-y-5">
              <span className="cs-section-label">System Design</span>
              <h2 className="cs-heading">Technical Component Architecture</h2>
              <div className="bg-[#131722] border border-white/[0.08] rounded-2xl p-4 sm:p-6">
                <div className="w-full rounded-xl overflow-hidden bg-[#0A0D14] border border-white/[0.06] p-2 sm:p-4">
                  <img
                    src={architectureImg}
                    alt="System Architecture Diagram"
                    className="w-full h-auto object-contain rounded-lg max-h-[600px] mx-auto"
                  />
                </div>
              </div>
            </div>
          )}

          {techStack.length > 0 && (
            <div className="bg-[#131722] border border-white/[0.08] rounded-2xl p-7 space-y-4">
              <h3 className="font-heading text-lg font-bold text-white">Technologies Used</h3>
              <div className="flex flex-wrap gap-2">
                {techStack.map((tech) => (
                  <span key={tech} className="tech-badge px-3 py-1.5 text-xs">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {(githubUrl || pdfUrl) && (
            <div className="p-7 bg-gradient-to-r from-orange-500/10 via-white/[0.02] to-transparent border border-orange-500/25 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="font-serif text-xl font-bold text-white mb-1">
                  Verify Assets &amp; Codebases
                </h3>
                <p className="font-body text-sm text-text-secondary">
                  Review verified details, contract agreements, and target source repositories.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                {githubUrl && (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-2.5 rounded-lg bg-orange-500 hover:bg-orange-400 text-[#0A0D14] font-heading text-xs font-bold inline-flex items-center gap-2 transition-all"
                  >
                    <Github className="w-4 h-4" /> GITHUB
                  </a>
                )}
                {pdfUrl && (
                  <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-2.5 rounded-lg bg-emerald-500/15 border border-emerald-500/35 hover:bg-emerald-500/25 text-emerald-300 font-mono text-xs font-semibold inline-flex items-center gap-2 transition-all"
                  >
                    <FileText className="w-4 h-4" /> VIEW PDF
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
