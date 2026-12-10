import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';

const RAIL_SECTIONS = [
  { id: 'hero', label: 'Intro' },
  { id: 'selected-work', label: 'Selected Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'tech-stack', label: 'Tech Stack' },
  { id: 'contact', label: 'Connect' },
];

export default function ScrollRail() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [continuousIdx, setContinuousIdx] = useState(0); // 0 .. RAIL_SECTIONS.length - 1
  const targetIdxRef = useRef(0);
  const currentIdxRef = useRef(0);
  const rafRef = useRef(null);

  useEffect(() => {
    const computeTarget = () => {
      const scrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const anchorY = scrollY + window.innerHeight * 0.35;

      const tops = RAIL_SECTIONS.map((sec) => {
        const el = document.getElementById(sec.id);
        return el ? el.getBoundingClientRect().top + scrollY : 0;
      });

      // Find nearest active section
      let active = 0;
      for (let i = 0; i < tops.length; i++) {
        if (anchorY >= tops[i]) {
          active = i;
        }
      }

      // Compute smooth continuous index across section anchors
      let continuous = 0;
      const last = tops.length - 1;
      if (maxScroll > 0 && scrollY >= maxScroll - 4) {
        continuous = last;
        active = last;
      } else if (anchorY <= tops[0]) {
        continuous = 0;
      } else if (anchorY >= tops[last]) {
        continuous = last;
      } else {
        for (let i = 0; i < last; i++) {
          if (anchorY >= tops[i] && anchorY <= tops[i + 1]) {
            const span = Math.max(1, tops[i + 1] - tops[i]);
            continuous = i + (anchorY - tops[i]) / span;
            break;
          }
        }
      }

      setActiveIndex(active);
      targetIdxRef.current = Math.min(last, Math.max(0, continuous));
    };

    const tick = () => {
      const diff = targetIdxRef.current - currentIdxRef.current;
      if (Math.abs(diff) > 0.001) {
        currentIdxRef.current += diff * 0.14;
        setContinuousIdx(currentIdxRef.current);
      } else if (currentIdxRef.current !== targetIdxRef.current) {
        currentIdxRef.current = targetIdxRef.current;
        setContinuousIdx(currentIdxRef.current);
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    computeTarget();
    rafRef.current = requestAnimationFrame(tick);
    window.addEventListener('scroll', computeTarget, { passive: true });
    window.addEventListener('resize', computeTarget, { passive: true });

    return () => {
      window.removeEventListener('scroll', computeTarget);
      window.removeEventListener('resize', computeTarget);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isAtLast = activeIndex >= RAIL_SECTIONS.length - 1;

  const handleStepScroll = () => {
    if (isAtLast) {
      scrollToSection(RAIL_SECTIONS[0].id);
    } else {
      scrollToSection(RAIL_SECTIONS[activeIndex + 1].id);
    }
  };

  const stepPx = 22;
  const trackHeight = (RAIL_SECTIONS.length - 1) * stepPx;
  const markerTop = continuousIdx * stepPx;

  return (
    <aside
      className="hidden xl:flex flex-col items-center gap-4 fixed left-3 2xl:left-7 top-1/2 -translate-y-1/2 z-40 select-none"
      aria-label="Page section progress"
    >
      {/* Vertical Dots & Smoothly Gliding Active Marker */}
      <div
        className="relative flex flex-col items-center justify-between"
        style={{ height: `${trackHeight + 12}px`, padding: '6px 0' }}
      >
        {/* Background vertical line */}
        <div
          className="absolute left-1/2 -translate-x-1/2 w-px bg-white/15 pointer-events-none"
          style={{ top: '6px', height: `${trackHeight}px` }}
          aria-hidden="true"
        />

        {/* Filled orange progress line */}
        <div
          className="absolute left-1/2 -translate-x-1/2 w-[1.5px] bg-gradient-to-b from-orange-500/40 to-orange-500 pointer-events-none"
          style={{ top: '6px', height: `${markerTop}px` }}
          aria-hidden="true"
        />

        {/* Smoothly animated gliding orange marker */}
        <span
          className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-orange-500 shadow-[0_0_14px_rgba(249,115,22,0.95)] ring-4 ring-orange-500/20 pointer-events-none z-20"
          style={{ top: `${6 + markerTop}px` }}
          aria-hidden="true"
        />

        {/* Section Stop Buttons */}
        {RAIL_SECTIONS.map((sec, idx) => {
          const isPassedOrActive = idx <= activeIndex;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToSection(sec.id)}
              aria-label={`Jump to ${sec.label}`}
              className="group relative z-10 w-5 h-3 flex items-center justify-center cursor-pointer"
            >
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isPassedOrActive
                    ? 'w-1.5 h-1.5 bg-orange-400/80 group-hover:scale-125'
                    : 'w-1.5 h-1.5 bg-white/30 group-hover:bg-orange-400 group-hover:scale-125'
                }`}
              />
              {/* Hover label pill */}
              <span className="pointer-events-none opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition-all duration-200 absolute left-6 whitespace-nowrap px-2.5 py-1 rounded-md bg-[#111520]/95 border border-white/15 font-mono text-[10px] uppercase tracking-wider text-white shadow-lg">
                {sec.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Persistent Scroll / Back-to-Top Button */}
      <button
        type="button"
        onClick={handleStepScroll}
        className="mt-2 flex flex-col items-center gap-1.5 text-white/55 hover:text-orange-400 transition-colors cursor-pointer px-1.5 py-2.5 rounded-full bg-[#0A0D14]/65 backdrop-blur-md border border-white/[0.08] hover:border-orange-500/40"
        aria-label={isAtLast ? 'Scroll back to top' : `Scroll down to ${RAIL_SECTIONS[activeIndex + 1].label}`}
      >
        <span
          className="font-mono text-[10px] tracking-[0.2em] uppercase"
          style={{ writingMode: 'vertical-rl' }}
        >
          {isAtLast ? 'Top' : 'Scroll'}
        </span>
        {isAtLast ? (
          <ArrowUp size={12} />
        ) : (
          <ArrowDown size={12} className="animate-bounce" />
        )}
      </button>
    </aside>
  );
}
