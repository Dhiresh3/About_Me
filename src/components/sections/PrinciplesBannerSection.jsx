import { ArrowRight } from 'lucide-react';
import { ENGINEERING_PRINCIPLES, PERSONAL_INFO } from '../../data/portfolioData';
import MagneticButton from '../ui/MagneticButton';
import { GithubIcon } from '../ui/SocialIcons';
import TiltCard3D from '../ui/TiltCard3D';

/**
 * Engineering Principles & Recruiter Banner adapted from DevFolio's banner & quote bands.
 */
export default function PrinciplesBannerSection({ onNavigate }) {
  return (
    <section className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Engineering Principles 3-column strip */}
        <div className="gsap-stagger-grid grid gap-6 md:grid-cols-3">
          {ENGINEERING_PRINCIPLES.map((item) => (
            <div key={item.code} className="gsap-stagger-item">
              <TiltCard3D maxTilt={4} className="h-full p-6">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-cyan-800">
                  {item.code}
                </p>
                <h3 className="mt-2 font-display text-lg font-bold text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {item.statement}
                </p>
              </TiltCard3D>
            </div>
          ))}
        </div>

        {/* High-contrast Recruiter Callout Banner */}
        <div className="gsap-reveal mt-12 overflow-hidden rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-[#0F172A] via-[#0E7490] to-[#0891B2] p-8 text-white shadow-2xl shadow-cyan-950/20 sm:p-12">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full border border-cyan-300/30 bg-white/10 px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-cyan-200 backdrop-blur-md">
                Recruiter &amp; Interviewer Ready
              </span>
              <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Ready to contribute to scalable Full-Stack, AI &amp; Systems Engineering teams.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-cyan-50/90 sm:text-base">
                Inspect my repositories on GitHub, review live project recordings above, or reach out
                directly to schedule a technical discussion.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <MagneticButton
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                className="bg-white text-[#0F172A] hover:bg-cyan-50"
              >
                <GithubIcon className="h-4 w-4" />
                <span>Explore GitHub</span>
              </MagneticButton>

              <MagneticButton
                href="#contact"
                variant="cyan"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
              >
                <span>Start a Conversation</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
