import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, ArrowUpRight, Sparkles, Video } from 'lucide-react';
import { PROJECTS, PROJECT_CATEGORIES } from '../../data/portfolioData';
import TiltCard3D from '../ui/TiltCard3D';

/**
 * Filterable Projects Showcase merging DevFolio's Isotope filter grid with the 3 real project videos.
 */
export default function ProjectsSection({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Controls */}
        <div className="gsap-reveal flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="section-eyebrow">Featured Engineering Work</span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              Interactive Project Demos
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Live video recordings from my engineering builds—click any card to launch the
              interactive video walkthrough and architecture breakdown.
            </p>
          </div>

          {/* DevFolio-style Category Filter Bar upgraded with Framer Motion pill */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="glass-card inline-flex flex-wrap gap-1.5 rounded-2xl p-1.5"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-xl px-4 py-2 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                    isSelected ? 'text-white' : 'text-slate-700 hover:text-[#0F172A]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-[#0F172A] shadow-sm"
                    />
                  )}
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <motion.div layout className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="flex"
              >
                <TiltCard3D
                  maxTilt={6}
                  onClick={() => onSelectProject(project)}
                  className="group w-full cursor-pointer p-5"
                  innerClassName="flex flex-col justify-between"
                >
                  <div>
                    {/* Video Preview Window */}
                    <div className="relative overflow-hidden rounded-xl border border-cyan-900/15 bg-slate-950">
                      <video
                        src={project.videoSrc}
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        onMouseEnter={(e) => {
                          e.currentTarget.play().catch(() => {});
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.pause();
                        }}
                        className="aspect-video w-full object-cover opacity-92 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-100"
                      />

                      {/* Overlay controls & category badge */}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/20" />

                      <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-slate-950/75 px-3 py-1 backdrop-blur-md">
                        <Video className="h-3 w-3 text-cyan-300" />
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan-100">
                          {project.category}
                        </span>
                      </div>

                      <div className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 font-mono text-[11px] font-bold text-[#0F172A] shadow-lg transition-transform duration-300 group-hover:scale-105 group-hover:bg-cyan-400">
                        <Play className="h-3 w-3 fill-current" />
                        <span>Watch Demo</span>
                      </div>
                    </div>

                    {/* Title & Summary */}
                    <div className="mt-5">
                      <h3 className="font-display text-xl font-bold text-[#0F172A] transition-colors group-hover:text-cyan-800">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 font-mono text-xs font-medium text-cyan-800">
                        {project.tagline}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">
                        {project.summary}
                      </p>
                    </div>

                    {/* Key Metrics Pills */}
                    <div className="mt-4 grid grid-cols-3 gap-2">
                      {project.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="rounded-xl border border-cyan-800/10 bg-white/70 px-2.5 py-2 text-center"
                        >
                          <p className="font-mono text-[9px] font-semibold uppercase tracking-wider text-slate-500">
                            {metric.label}
                          </p>
                          <p className="mt-0.5 truncate font-mono text-[11px] font-bold text-[#0F172A]">
                            {metric.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack + CTA Footer */}
                  <div className="mt-5 border-t border-cyan-900/10 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-cyan-800/15 bg-white/75 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-800"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center justify-between text-xs font-semibold text-cyan-900">
                      <span className="inline-flex items-center gap-1.5 font-mono">
                        <Sparkles className="h-3.5 w-3.5 text-cyan-600" />
                        Inspect Architecture
                      </span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F172A] text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-cyan-600">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </TiltCard3D>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
