import React, { useState, useEffect, useRef } from 'react';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/projectsData';

const FILTERS = ['All', 'Web', 'Mobile', 'Backend', 'ML / Data', 'DevOps'];

function RevealItem({ children, delay = 0 }) {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(domRef.current);
          }
        });
      },
      { threshold: 0.08 }
    );

    const currentRef = domRef.current;
    if (currentRef) observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  return (
    <div
      ref={domRef}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
        transition: `opacity 0.65s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform 0.65s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
        willChange: 'opacity, transform',
      }}
    >
      {children}
    </div>
  );
}

export default function Projects() {
  const [activeTab, setActiveTab] = useState('All');

  const filteredProjects =
    activeTab === 'All'
      ? projects
      : projects.filter((p) => p.categories.includes(activeTab));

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
          <span className="section-eyebrow">Projects Inventory</span>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7">
              <h1 className="font-serif font-bold text-4xl sm:text-5xl lg:text-6xl text-white tracking-[-0.025em] leading-[1.03]">
                Engineering Showcase{' '}
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="font-body text-sm sm:text-base text-text-secondary leading-relaxed">
                A catalogue of production platforms, distributed backends, mobile applications, and
                machine learning systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Grid */}
      <section className="py-12 sm:py-16 relative z-10">
        <div className="container-site">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 mb-10 pb-5 border-b border-white/[0.07]">
            {FILTERS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-lg font-mono text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer border ${
                    isActive
                      ? 'bg-orange-500 text-[#0A0D14] border-orange-500 shadow-[0_6px_18px_rgba(249,115,22,0.28)]'
                      : 'bg-white/[0.03] text-text-secondary border-white/10 hover:border-orange-500/50 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => {
              const displayIndex = String(index + 1).padStart(2, '0');
              const delay = (index % 3) * 80;

              return (
                <RevealItem key={project.id} delay={delay}>
                  <div className="relative h-full">
                    <span
                      className="absolute top-5 right-6 font-mono text-xs font-semibold text-white/25 pointer-events-none z-10"
                      aria-hidden="true"
                    >
                      #{displayIndex}
                    </span>
                    <ProjectCard project={project} variant="featured" />
                  </div>
                </RevealItem>
              );
            })}
          </div>

          {filteredProjects.length === 0 && (
            <div className="py-16 text-center text-text-secondary">
              <p className="font-mono text-sm">// No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
