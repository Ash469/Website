import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Shield, Settings, Server, Database, Globe, Layers } from 'lucide-react';
import lotusSvg from './lotus.svg?raw';
import lotusSs1 from '../../experience/LotusTraders/ss1.png';
import lotusSs2 from '../../experience/LotusTraders/ss2.png';
import lotusSs3 from '../../experience/LotusTraders/ss3.png';

const project = {
  roles: [
    { title: 'Product & Requirement Scoping', desc: 'Translated the client\'s physical print catalogues and B2B requirements into a digital system centered on product specifications and enquiry workflows.' },
    { title: 'Full-Stack Development', desc: 'Built the Next.js frontend catalog pages, product routing tables, MongoDB database connection pools, and NextAuth admin API endpoints.' },
    { title: 'Database & Seeding Operations', desc: 'Designed the MongoDB document reference schemas and seeded over 150+ heavy machinery product records across 8 distinct business categories.' }
  ],
  decisions: [
    {
      decision: 'Document Reference Graph in MongoDB',
      reason: 'Modeled relationships between heavy machinery equipment as a flexible document-reference array. This allowed related products to dynamically link without strict relational constraint overhead, powering automated recommendations on product views.'
    },
    {
      decision: 'Next.js Incremental Static Regeneration (ISR)',
      reason: 'Configured ISR to pre-render 150+ machinery catalog pages statically. This delivered instant page loads and optimal SEO indexing while automatically validating and updating pages in the background when admin records changed.'
    },
    {
      decision: 'NextAuth.js Administration Gate',
      reason: 'Configured NextAuth authentication rules to separate administrative tools from public catalog routes. Admins could manage listings, structure category maps, and read active customer B2B leads securely.'
    }
  ],
  problems: [
    { problem: 'Offline-Only Catalogues', solution: 'Digitized a 150+ heavy machinery catalog across 8 categories from paper records.' },
    { problem: 'Pricing Negotiation Terms', solution: 'Designed an enquiry-capture routing workflow rather than a standard e-commerce cart.' },
    { problem: 'Static Data Maintenance', solution: 'Built a custom database-backed admin panel, eliminating developer intervention for edits.' },
    { problem: 'SEO / Search Rankings', solution: 'Utilized Next.js server-side metadata generation and ISR to maximize discoverability.' }
  ],
  techMatrix: [
    { area: 'Framework & Typing', tech: 'Next.js (App / Pages), TypeScript' },
    { area: 'Styling & Layout', tech: 'Tailwind CSS, Responsive Grid Systems' },
    { area: 'Database Storage', tech: 'MongoDB, Mongoose ODM' },
    { area: 'Authentication Gate', tech: 'NextAuth.js, JWT Tokens' },
    { area: 'Serving & Caching', tech: 'Next.js ISR, Edge Caching' },
    { area: 'Hosting & Deploy', tech: 'Vercel, Production URL Configuration' }
  ]
};

export default function LotusTraders() {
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
            <div className="lg:col-span-7">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                <span className="badge-live"><span className="live-dot" />Client Production</span>
                <span className="badge-orange">Next.js · Full-Stack · B2B</span>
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
                Lotus Traders Machinery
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
                A high-performance B2B catalog and lead generation platform built from scratch for a heavy construction machinery supplier in Guwahati, India.
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-8">
                <a
                  href="https://www.lotustradersmachinery.com/"
                  className="btn btn-primary"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Globe size={15} /> Live Website <ArrowUpRight size={15} />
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
                  { value: '150+', label: 'Products Digitized' },
                  { value: '8', label: 'Equipment Categories' },
                  { value: '1', label: 'Production Client App' },
                  { value: 'Next.js ISR', label: 'Rendering Mode' }
                ].map(({ value, label }) => (
                  <div
                    key={label}
                    style={{ background: 'var(--bg-card)', padding: '1.25rem' }}
                  >
                    <div className="metric-number" style={{ fontSize: '1.5rem', color: 'var(--orange-light)' }}>{value}</div>
                    <div className="metric-label" style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)', marginTop: '0.25rem' }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Compact Live Preview */}
            <div className="lg:col-span-5">
              <a
                href="https://www.lotustradersmachinery.com/"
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
                      lotustradersmachinery.com
                    </span>
                  </div>
                  <ArrowUpRight size={13} className="text-text-muted group-hover:text-orange-400 transition-colors" />
                </div>
                <img
                  src={lotusSs1}
                  alt="Lotus Traders Machinery live website screenshot"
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
            <div className="cs-section-label">Commercial B2B System</div>
            <h2 className="cs-heading" style={{ fontSize: '1.75rem', marginBottom: '1.25rem' }}>Bridging Offline Sales to Digital Discovery</h2>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: '1.25rem' }}>
              Lotus Traders manages heavy civil engineering equipment where pricing is strictly negotiated based on lease durations and quantity requirements. Traditional e-commerce shopping carts do not fit this business model. 
            </p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.75 }}>
              This platform replaces static paper sheets with a data-driven catalog that organizes specifications, lists features, and maps product relationships. Users can browse categories, discover similar machinery, and route instant structured enquiry leads directly to the sales team.
            </p>
          </div>

          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <Globe size={16} style={{ color: 'var(--orange)' }} />
              <h3 style={{ fontSize: '1.05rem', fontWeight: 800 }}>Business Model Flow</h3>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1rem' }}>
              Rather than shopping checkouts, the engine processes direct negotiation intent:
            </p>
            {['Discover catalog machinery', 'Explore specs & attachments', 'Evaluate recommended relations', 'Submit B2B enquiry request', 'Admin follows up on sales lead'].map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.4rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <CheckCircle2 size={13} style={{ color: 'var(--orange)' }} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* LIVE WEBSITE SHOWCASE */}
        <div className="case-study-section">
          <div className="cs-section-label">Live Website Showcase</div>
          <h2 className="cs-heading">Production Platform Screens</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[lotusSs1, lotusSs2, lotusSs3].map((img, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-white/10 bg-[#111520] overflow-hidden hover:border-orange-500/40 transition-colors"
              >
                <img
                  src={img}
                  alt={`Lotus Traders Machinery screenshot ${idx + 1}`}
                  loading="lazy"
                  className="w-full h-52 object-cover object-top"
                />
              </div>
            ))}
          </div>
        </div>

        {/* DATABASE RELATIONSHIPS DIAGRAM */}
        <div className="case-study-section">
          <div className="cs-section-label">Database Schema</div>
          <h2 className="cs-heading">MongoDB Relational Reference Graph</h2>
          
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '2rem', marginTop: '1.5rem', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <div style={{ width: '100%', maxWidth: '380px', opacity: 0.85 }} dangerouslySetInnerHTML={{ __html: lotusSvg }} />
          </div>
        </div>

        {/* ROLES & SECTIONS */}
        <div className="case-study-section">
          <div className="cs-section-label">My Contribution</div>
          <h2 className="cs-heading">Development Areas</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', marginTop: '1.5rem' }}>
            {project.roles.map((role, idx) => (
              <div key={idx} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                  <Database size={16} style={{ color: 'var(--orange)' }} />
                  <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '0.95rem', fontWeight: 800, color: 'var(--text-primary)' }}>{role.title}</h4>
                </div>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>{role.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ADMIN PANEL STRUCTURE */}
        <div className="case-study-section">
          <div className="cs-section-label">Administrative Control</div>
          <h2 className="cs-heading">NextAuth Administrative Portal</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '2.5rem', marginTop: '1.5rem' }} className="two-col-grid">
            <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
                <Shield size={18} style={{ color: 'var(--orange)' }} />
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800 }}>Admin Access Map</h3>
              </div>
              <pre className="arch-diagram" style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{`  Customer ──→ Public Catalog (SEO Indexed / Fast ISR Pages)
  
  Admin ────→ NextAuth Gate (Protected Portal)
                   │
         ┌─────────┴─────────┐
         ▼                   ▼
   [ CMS Manager ]     [ Leads Inbox ]
   • Add Machinery     • View enquiries
   • Map Categories    • Track metadata
   • Edit Spec Cards   • Contact routes`}</pre>
            </div>

            <div>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: '1rem' }}>
                A critical design goal was making the catalogue fully maintainable without developer assistance. The client can edit high-res images, modify technical specifications, change equipment relations, and read incoming purchase leads directly from a custom CMS.
              </p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.75 }}>
                Authentication rules are strictly managed at the framework level via NextAuth.js JWT adapters, ensuring administrative tools and leads routes remain closed to search bots and public visitors.
              </p>
            </div>
          </div>
        </div>

        {/* SOLVED PROBLEMS */}
        <div className="case-study-section">
          <div className="cs-section-label">Engineering Solutions</div>
          <h2 className="cs-heading">Challenges Solved</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem', marginTop: '1.5rem' }}>
            {project.problems.map((p, idx) => (
              <div key={idx} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.5rem' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--orange)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Problem Space</div>
                <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>{p.problem}</div>
                <div style={{ width: '20px', height: '1px', background: 'var(--border)', marginBottom: '0.75rem' }} />
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Architecture Fix</div>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{p.solution}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ENGINEERING DECISIONS */}
        <div className="case-study-section">
          <div className="cs-section-label">Engineering Decisions</div>
          <h2 className="cs-heading">Architecture Trade-offs</h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
            {project.decisions.map((d, i) => (
              <div
                key={i}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: '12px',
                  padding: '1.5rem',
                  display: 'grid',
                  gridTemplateColumns: '1fr 2fr',
                  gap: '2rem',
                  alignItems: 'start'
                }}
                className="decision-row"
              >
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--orange)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Decision Choice</div>
                  <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '0.95rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.35 }}>{d.decision}</h4>
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Rationale & Impact</div>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{d.reason}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* TECHNOLOGY MATRIX */}
        <div className="case-study-section">
          <div className="cs-section-label">Technologies</div>
          <h2 className="cs-heading">Engine & Tooling Matrix</h2>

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
          .decision-row { grid-template-columns: 1fr !important; gap: 1rem !important; }
        }
      `}</style>
    </div>
  );
}
