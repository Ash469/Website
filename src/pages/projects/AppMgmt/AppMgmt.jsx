import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Shield,
  Smartphone,
  Bell,
  Layers,
  Database,
  Lock,
  Globe,
  Github,
} from 'lucide-react';
import janSambadImg from './image.png';

const project = {
  links: {
    live: 'https://assam-intern-web.vercel.app/',
    webRepo: 'https://github.com/Ash469/AssamInternWeb',
    appRepo: 'https://github.com/Ash469/AssamApp',
  },
  roles: [
    {
      title: 'Citizen (Applicant)',
      desc: 'Submits civic grievances across Assam districts, attaches supporting details, and tracks live application review status.',
    },
    {
      title: 'District Administrator',
      desc: 'Reviews incoming grievances, verifies citizen submissions, updates redressal states, and coordinates district-level resolution.',
    },
  ],
  decisions: [
    {
      decision: 'Unified Web Portal + Flutter Mobile Ecosystem',
      reason: 'Built both the public Next.js/React web portal (Jan Sambad Assam) for broad citizen accessibility and the companion Flutter mobile app for on-the-go submission and district-level tracking.',
    },
    {
      decision: 'Cloud Firestore Real-Time Sync',
      reason: 'Utilized Firestore snapshot listeners so any grievance status update performed by a district administrator is reflected in the citizen tracking view immediately without polling.',
    },
    {
      decision: 'Admin Verification & FCM Alert Pipelines',
      reason: 'Paired role-based authentication and verification gates with Firebase Cloud Messaging (FCM) to eliminate spam submissions and push instant status alerts.',
    },
  ],
  problems: [
    {
      problem: 'Fragmented Grievance Channels',
      solution: 'Unified citizen complaint intake across all Assam districts into one accessible portal.',
    },
    {
      problem: 'Opaque Application Tracking',
      solution: 'Built real-time application tracking so citizens can see exactly what happens next.',
    },
    {
      problem: 'Spam & Unverified Submissions',
      solution: 'Enforced role-based Citizen/Admin authentication and structured verification flows.',
    },
    {
      problem: 'Delayed Status Communication',
      solution: 'Wired Firebase Cloud Messaging (FCM) triggers directly to grievance state transitions.',
    },
  ],
  techMatrix: [
    { area: 'Web Portal', tech: 'Next.js, React, TypeScript, Tailwind CSS' },
    { area: 'Mobile Application', tech: 'Flutter (Dart), Provider, Dio, PDF Export' },
    { area: 'Database & Cache', tech: 'Prisma, Supabase, MongoDB, Redis' },
    { area: 'Auth & Security', tech: 'JWT Authentication, RBAC, Firebase Admin' },
    { area: 'Notifications', tech: 'Firebase Cloud Messaging (FCM), Twilio' },
    { area: 'Deployment', tech: 'Vercel (Web), Android APK (v1.1.0)' },
  ],
};

export default function AppMgmt() {
  return (
    <div style={{ paddingTop: '68px', minHeight: '100vh', backgroundColor: 'var(--bg)', color: 'var(--text-primary)' }}>
      {/* HERO SECTION */}
      <div className="case-study-hero">
        <div className="container-site">
          <Link
            to="/projects"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              color: 'var(--text-muted)',
              textDecoration: 'none',
              marginBottom: '2rem',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
          >
            <ArrowLeft size={13} />
            Back to Projects
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Title, Links & Metrics */}
            <div className="lg:col-span-7">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                <span className="badge-live"><span className="live-dot" />Live Platform</span>
                <span className="badge-orange">Civic Tech · Web &amp; Flutter · Firebase</span>
              </div>

              <h1
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2.4rem, 5vw, 4rem)',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  letterSpacing: '-0.025em',
                  lineHeight: 1.05,
                  marginBottom: '0.75rem',
                }}
              >
                Jan Sambad Assam
              </h1>

              <p
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.1rem',
                  color: 'var(--text-secondary)',
                  fontWeight: 500,
                  marginBottom: '1.5rem',
                  maxWidth: '620px',
                  lineHeight: 1.55,
                }}
              >
                Civic Grievance Redressal Portal &amp; Mobile App — a public platform for Assam enabling citizens across all districts to submit grievances, track applications, and receive district-level review updates.
              </p>

              {/* External Links */}
              <div className="flex flex-wrap items-center gap-3 mb-8">
                <a href={project.links.live} className="btn btn-primary" target="_blank" rel="noreferrer">
                  <Globe size={15} /> Live Website <ArrowUpRight size={15} />
                </a>
                <a href={project.links.webRepo} className="btn btn-secondary" target="_blank" rel="noreferrer">
                  <Github size={15} className="text-orange-400" /> Web GitHub <ArrowUpRight size={15} />
                </a>
                <a href={project.links.appRepo} className="btn btn-secondary" target="_blank" rel="noreferrer">
                  <Github size={15} className="text-orange-400" /> App GitHub <ArrowUpRight size={15} />
                </a>
              </div>

              {/* Metrics Grid */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                  gap: '1px',
                  background: 'var(--border)',
                  borderRadius: '12px',
                  overflow: 'hidden',
                }}
              >
                {[
                  { value: '35 Districts', label: 'All Assam Coverage' },
                  { value: '12 Categories', label: 'Civic Issues' },
                  { value: '4 Steps', label: 'Redressal Flow' },
                  { value: 'Web + App', label: 'Next.js & Flutter' },
                ].map(({ value, label }) => (
                  <div key={label} style={{ background: 'var(--bg-card)', padding: '1.25rem' }}>
                    <div className="metric-number" style={{ fontSize: '1.5rem', color: 'var(--orange-light)' }}>{value}</div>
                    <div className="metric-label" style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)', marginTop: '0.25rem' }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Compact Portal Preview */}
            <div className="lg:col-span-5">
              <a
                href={project.links.live}
                target="_blank"
                rel="noreferrer"
                className="group block rounded-2xl border border-white/15 bg-[#111520] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.55)] hover:border-orange-500/50 transition-all duration-300"
              >
                <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/10 bg-white/[0.03]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-white/25" />
                    <span className="w-2 h-2 rounded-full bg-white/25" />
                    <span className="w-2 h-2 rounded-full bg-white/25" />
                    <span className="ml-2 font-mono text-[11px] text-text-muted group-hover:text-orange-400 transition-colors">
                      assam-intern-web.vercel.app
                    </span>
                  </div>
                  <ArrowUpRight size={13} className="text-text-muted group-hover:text-orange-400 transition-colors" />
                </div>
                <img
                  src={janSambadImg}
                  alt="Jan Sambad Assam Civic Grievance Redressal Portal screenshot"
                  className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="container-site" style={{ padding: '0 0 6rem' }}>
        {/* OVERVIEW & PROBLEM */}
        <div className="case-study-section two-col-grid" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '3.5rem' }}>
          <div>
            <div className="cs-section-label">Civic Operations</div>
            <h2 className="cs-heading" style={{ fontSize: '1.75rem', marginBottom: '1.25rem' }}>
              Your Voice. Our Assam.
            </h2>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: '1.25rem' }}>
              Jan Sambad Assam provides a simpler, transparent way for citizens from every village and city across Assam to raise civic issues that matter where they live—and see what happens next.
            </p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.75 }}>
              Combining a public web portal with a Flutter mobile application, the system routes citizen grievances directly to district-level review teams while giving applicants real-time tracking from submission through resolution.
            </p>
          </div>

          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <Lock size={16} style={{ color: 'var(--orange)' }} />
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Core Platform Capabilities</h3>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1rem' }}>
              Designed for transparent district-level grievance redressal:
            </p>
            {[
              'Submit a grievance across categorized civic issues',
              'Track application progress in real time',
              'Dedicated Citizen Login & Admin Login portals',
              'District-level review & verification workflow',
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.5rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                <CheckCircle2 size={13} style={{ color: 'var(--orange)' }} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ACCESS CONTROL */}
        <div className="case-study-section">
          <div className="cs-section-label">Role Access</div>
          <h2 className="cs-heading">Citizen &amp; Admin Architecture</h2>

          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '2.5rem', marginTop: '1.5rem' }} className="two-col-grid">
            <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
                <Shield size={18} style={{ color: 'var(--orange)' }} />
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Role Access Map</h3>
              </div>
              <pre className="arch-diagram" style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{`                  Authenticated Account
                            │
               ┌────────────┴────────────┐
               ▼                         ▼
          [ CITIZEN ]                [ ADMIN ]
               │                         │
         • Submit grievances       • District-level review
         • Track application       • Update redressal status
         • Receive FCM alerts      • Manage category logs`}</pre>
            </div>

            <div className="flex flex-col justify-center space-y-4">
              {project.roles.map((r) => (
                <div key={r.title} className="p-5 rounded-xl bg-[#131722] border border-white/[0.08]">
                  <h4 className="font-heading text-sm font-bold text-orange-400 mb-1.5">{r.title}</h4>
                  <p className="font-body text-sm text-text-secondary leading-relaxed">{r.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* DATA ARCHITECTURE MAP */}
        <div className="case-study-section">
          <div className="cs-section-label">Data Architecture</div>
          <h2 className="cs-heading">Firebase &amp; Web Infrastructure</h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', marginTop: '1.5rem' }}>
            {[
              {
                title: 'Firebase Auth',
                desc: 'Controls secure Citizen & Admin sign-in, session persistence, and role verification.',
                icon: <Smartphone size={16} style={{ color: 'var(--orange)' }} />,
              },
              {
                title: 'Firestore Collections',
                desc: 'Houses structured schemas for Citizens, Grievances, Districts, and Status Logs.',
                icon: <Database size={16} style={{ color: 'var(--orange)' }} />,
              },
              {
                title: 'Real-Time Sync',
                desc: 'Drives instant application status updates through Firestore snapshot streams.',
                icon: <Layers size={16} style={{ color: 'var(--orange)' }} />,
              },
              {
                title: 'FCM Alerts',
                desc: 'Dispatches background push notifications whenever a district admin updates a ticket.',
                icon: <Bell size={16} style={{ color: 'var(--orange)' }} />,
              },
            ].map((node, idx) => (
              <div key={idx} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                  {node.icon}
                  <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)' }}>{node.title}</h4>
                </div>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{node.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* SOLVED PROBLEMS */}
        <div className="case-study-section">
          <div className="cs-section-label">Solutions Overview</div>
          <h2 className="cs-heading">Operational Fixes</h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem', marginTop: '1.5rem' }}>
            {project.problems.map((p, idx) => (
              <div key={idx} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.5rem' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--orange)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Problem Space</div>
                <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>{p.problem}</div>
                <div style={{ width: '20px', height: '1px', background: 'var(--border)', marginBottom: '0.75rem' }} />
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Architecture Fix</div>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{p.solution}</p>
              </div>
            ))}
          </div>
        </div>

        {/* TECHNOLOGY MATRIX */}
        <div className="case-study-section">
          <div className="cs-section-label">Technologies</div>
          <h2 className="cs-heading">Engine &amp; Tooling Matrix</h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '1.5rem' }}>
            {project.techMatrix.map((item, idx) => (
              <div key={idx} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '10px', padding: '1.25rem' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', fontWeight: 600, color: 'var(--orange)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                  {item.area}
                </div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                  {item.tech}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .two-col-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
        }
      `}</style>
    </div>
  );
}
