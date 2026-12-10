import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Server, ShieldAlert, Globe, Smartphone } from 'lucide-react';

import logoImg from './image.png';

export default function TechnicheDevOpsExp() {
  const metrics = [
    { value: 'AWS EC2', label: 'Hosting Infrastructure', desc: 'High-availability cloud staging' },
    { value: 'Nginx', label: 'Reverse Proxy', desc: 'Load balancing and SSL config' },
    { value: 'CI/CD', label: 'Automation Pipelines', desc: 'Zero downtime build workflows' },
  ];

  const overview = [
    'Overseeing complete server infrastructure, deployment operations, proxy layer management, and package distribution networks for Techniche, the premier national technical festival of IIT Guwahati.',
    'Responsible for hosting scalable web architectures on AWS EC2, configuring secure SSL/TLS protocols via Nginx proxy layers, and distributing native Android builds smoothly.',
  ];

  const capabilities = [
    'Managed AWS EC2 infrastructure, Nginx reverse proxy, DNS and multiple production applications.',
    'Built Docker-based CI/CD pipelines that automatically deploy merged code to production within seconds.',
    'Developed and maintained event admin systems, CA portal and QR-based volunteer verification.',
    'Supported the Techniche Android application with features including registration, voting, navigation and GHM leaderboard.',
    'Managed a platform reaching 81K+ visitors, 2.3M requests and 95%+ cached traffic.',
  ];

  const cards = [
    {
      icon: <Server className="w-5 h-5" />,
      title: 'Cloud Operations Infrastructure',
      desc: 'Scalable computing environments running EC2 instance stacks, customized storage security rules, and container setups.',
    },
    {
      icon: <ShieldAlert className="w-5 h-5" />,
      title: 'Nginx & SSL Configuration',
      desc: 'Reverse proxy routers directing system endpoints securely, handling compression parameters and SSL verification keys.',
    },
  ];

  const techStack = [
    'AWS (EC2, S3)',
    'Nginx Proxy Layers',
    'Docker Containers',
    'CI/CD Pipelines',
    'Bash Scripting',
    'Android Deployment',
  ];

  return (
    <div className="pt-[72px] min-h-screen bg-[#0A0D14] text-text-primary">
      {/* Header */}
      <section className="case-study-hero">
        <div className="container-site">
          <Link
            to="/experience"
            className="inline-flex items-center gap-2 font-mono text-xs text-text-muted hover:text-orange-400 mb-7 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Experience
          </Link>

          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
            <div className="flex items-start gap-5">
              <div className="w-24 h-16 sm:w-28 sm:h-20 rounded-2xl bg-white/[0.07] border border-white/15 p-2 flex items-center justify-center shrink-0">
                <img
                  src={logoImg}
                  alt="Techniche"
                  className="w-full h-full object-contain rounded-xl"
                />
              </div>
              <div>
                <h1 className="font-serif font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-[-0.025em]">
                  Techniche, IIT Guwahati
                </h1>
                <p className="font-heading text-base sm:text-lg font-medium text-text-secondary mt-1.5">
                  DevOps Head &amp; Core Team
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="https://techniche.org.in/"
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-lg bg-orange-500 hover:bg-orange-400 text-[#0A0D14] font-heading text-xs font-bold tracking-wide inline-flex items-center gap-2 transition-all hover:-translate-y-0.5"
              >
                VISIT WEBSITE <Globe className="w-4 h-4" />
              </a>
              <a
                href="https://apps.apple.com/in/app/techniche/id6751044164"
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-lg border border-white/15 bg-white/[0.04] hover:border-orange-500/50 text-white font-heading text-xs font-semibold tracking-wide inline-flex items-center gap-2 transition-all hover:-translate-y-0.5"
              >
                APP STORE <Smartphone className="w-4 h-4 text-orange-400" />
              </a>
              <a
                href="https://play.google.com/store/apps/details?id=com.techniche.techniche_app"
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-lg border border-white/15 bg-white/[0.04] hover:border-orange-500/50 text-white font-heading text-xs font-semibold tracking-wide inline-flex items-center gap-2 transition-all hover:-translate-y-0.5"
              >
                PLAY STORE <Smartphone className="w-4 h-4 text-orange-400" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="container-site py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          {/* Main Area */}
          <div className="lg:col-span-2 space-y-12">
            <div className="space-y-4">
              <span className="cs-section-label">Project Overview</span>
              <h2 className="cs-heading">Overview &amp; Summary</h2>
              <div className="text-text-secondary font-body leading-relaxed text-base space-y-4">
                {overview.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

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
          </div>

          {/* Sidebar */}
          <div className="space-y-6 lg:sticky lg:top-28">
            <div className="bg-[#131722] border border-white/[0.08] rounded-2xl p-6 space-y-5">
              <h3 className="font-heading text-base font-bold text-white border-b border-white/[0.07] pb-3">
                Project Impact
              </h3>
              <div className="space-y-3.5">
                {metrics.map((m, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-[#0D111A] border border-white/[0.06] rounded-xl"
                  >
                    <div className="font-heading text-2xl font-bold text-orange-400 mb-0.5">
                      {m.value}
                    </div>
                    <div className="font-heading text-sm font-semibold text-white">{m.label}</div>
                    <div className="font-body text-xs text-text-muted mt-1">{m.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#131722] border border-white/[0.08] rounded-2xl p-6 space-y-4">
              <h3 className="font-heading text-base font-bold text-white border-b border-white/[0.07] pb-3">
                Technologies Used
              </h3>
              <div className="flex flex-wrap gap-2">
                {techStack.map((tech) => (
                  <span key={tech} className="tech-badge">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
