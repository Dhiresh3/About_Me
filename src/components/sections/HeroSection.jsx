import { motion } from 'framer-motion';
import { ArrowDownRight, Mail, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import HeroCanvas3D from '../three/HeroCanvas3D';
import MagneticButton from '../ui/MagneticButton';
import { GithubIcon, LinkedinIcon } from '../ui/SocialIcons';
import TypedText from '../ui/TypedText';

/**
 * Hero Section merging DevFolio's asymmetric split layout with a live interactive 3D R3F centerpiece.
 */
export default function HeroSection({ onNavigate }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 lg:min-h-[92vh] lg:pt-36"
    >
      {/* Parallax atmospheric cyan glow layers */}
      <div
        aria-hidden="true"
        data-parallax="-0.15"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-cyan-300/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        data-parallax="0.12"
        className="pointer-events-none absolute top-24 right-0 h-[420px] w-[420px] rounded-full bg-sky-300/30 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Content Column (DevFolio Hero Content structure) */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="glass-card mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              <span className="font-mono text-xs font-medium text-slate-700">
                {PERSONAL_INFO.availability}
              </span>
            </div>

            <p className="mb-2 flex items-center gap-2 font-mono text-sm font-semibold uppercase tracking-widest text-cyan-800">
              <Sparkles className="h-4 w-4 text-cyan-600" />
              Hello, I&apos;m
            </p>

            <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#0F172A] sm:text-5xl lg:text-6xl">
              {PERSONAL_INFO.fullName}
            </h1>

            <div className="mt-4 min-h-[2.25rem]">
              <TypedText strings={PERSONAL_INFO.typedRoles} />
            </div>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg">
              {PERSONAL_INFO.degree} undergraduate at{' '}
              <span className="font-semibold text-[#0F172A]">
                {PERSONAL_INFO.institution}
              </span>
              . Focused on scalable full-stack web architecture, AI &amp; computer vision workflows,
              and embedded IoT robotics.
            </p>

            {/* Primary Magnetic CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticButton
                href="#projects"
                variant="primary"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('projects');
                }}
              >
                <span>Explore Project Demos</span>
                <ArrowDownRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                href="#contact"
                variant="secondary"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
              >
                <span>Contact Me</span>
              </MagneticButton>
            </div>

            {/* Social Quick Bar */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs uppercase tracking-wider text-slate-500">
                Connect:
              </span>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card inline-flex items-center gap-2 rounded-xl px-3.5 py-2 font-mono text-xs font-medium text-slate-800 transition hover:-translate-y-0.5 hover:border-cyan-500/50 hover:text-cyan-900"
              >
                <GithubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card inline-flex items-center gap-2 rounded-xl px-3.5 py-2 font-mono text-xs font-medium text-slate-800 transition hover:-translate-y-0.5 hover:border-cyan-500/50 hover:text-cyan-900"
              >
                <LinkedinIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="glass-card inline-flex items-center gap-2 rounded-xl px-3.5 py-2 font-mono text-xs font-medium text-slate-800 transition hover:-translate-y-0.5 hover:border-cyan-500/50 hover:text-cyan-900"
              >
                <Mail className="h-4 w-4" />
                <span>{PERSONAL_INFO.email}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Interactive 3D Centerpiece Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            <HeroCanvas3D />

            {/* Floating recruiter-friendly telemetry glass badges */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-card-strong pointer-events-none absolute top-4 left-2 hidden rounded-2xl px-4 py-2.5 sm:block"
            >
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-cyan-800">
                Core Stack
              </p>
              <p className="mt-0.5 font-mono text-xs font-semibold text-[#0F172A]">
                Python · Java · C · JS · React
              </p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              className="glass-card-strong pointer-events-none absolute right-2 bottom-16 hidden rounded-2xl px-4 py-2.5 sm:block"
            >
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-cyan-800">
                Verified Build Tracks
              </p>
              <p className="mt-0.5 font-mono text-xs font-semibold text-[#0F172A]">
                AI Systems · 3D Web · IoT Robotics
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
