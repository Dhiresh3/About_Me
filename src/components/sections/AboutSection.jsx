import { GraduationCap, Code, Cpu, Compass } from 'lucide-react';
import {
  ABOUT_ME_STATEMENT,
  PERSONAL_INFO,
  TECH_STACK_GROUPS,
} from '../../data/portfolioData';
import TiltCard3D from '../ui/TiltCard3D';

const FACT_ICONS = [GraduationCap, Compass, Cpu, Code];

/**
 * About Me & Skills Section merging DevFolio's split portrait + skill bars with Dhiresh's real data.
 */
export default function AboutSection() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Portrait & Quick Facts Card (DevFolio about-img + Legacy unnamed.jpg) */}
          <div className="gsap-reveal lg:col-span-5">
            <TiltCard3D maxTilt={5} className="p-5 sm:p-6">
              <div className="relative overflow-hidden rounded-2xl border border-cyan-700/15 bg-slate-900/5">
                <img
                  src={PERSONAL_INFO.profileImage}
                  alt={PERSONAL_INFO.fullName}
                  className="aspect-[4/4.3] w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/60 bg-white/80 p-3.5 backdrop-blur-md">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="font-display text-sm font-bold text-[#0F172A]">
                        {PERSONAL_INFO.fullName}
                      </p>
                      <p className="font-mono text-[11px] text-cyan-800">
                        {PERSONAL_INFO.degree}
                      </p>
                    </div>
                    <span className="rounded-lg bg-[#0F172A] px-2.5 py-1 font-mono text-[10px] font-semibold text-cyan-200">
                      RGIT
                    </span>
                  </div>
                </div>
              </div>

              {/* Structured Quick Facts */}
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {ABOUT_ME_STATEMENT.quickFacts.map((fact, idx) => {
                  const Icon = FACT_ICONS[idx % FACT_ICONS.length];
                  return (
                    <div
                      key={fact.label}
                      className="rounded-xl border border-cyan-800/10 bg-white/60 p-3"
                    >
                      <div className="flex items-center gap-2 text-cyan-800">
                        <Icon className="h-3.5 w-3.5 shrink-0" />
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider">
                          {fact.label}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-semibold text-[#0F172A]">{fact.value}</p>
                    </div>
                  );
                })}
              </div>
            </TiltCard3D>
          </div>

          {/* Right Content: Recruiter-Focused About Me Statement + Skill Matrix */}
          <div className="lg:col-span-7">
            <div className="gsap-reveal">
              <span className="section-eyebrow">{ABOUT_ME_STATEMENT.eyebrow}</span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
                {ABOUT_ME_STATEMENT.headline}
              </h2>

              {/* Clearly marked About Me statement rendered from ABOUT_ME_STATEMENT in portfolioData.js */}
              <div className="glass-card mt-6 space-y-4 rounded-2xl p-6 sm:p-7">
                {ABOUT_ME_STATEMENT.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="text-justify text-base leading-relaxed text-slate-700">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Categorized Tech Stack Pills */}
            <div className="gsap-reveal mt-6 grid gap-3 sm:grid-cols-3">
              {TECH_STACK_GROUPS.map((group) => (
                <div key={group.group} className="glass-card rounded-2xl p-4">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-800">
                    {group.group}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-cyan-800/15 bg-white/75 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-800"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
