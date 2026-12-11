import { useState } from 'react';
import {
  Mail,
  Copy,
  Check,
  MapPin,
  ArrowUp,
  GraduationCap,
} from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { GithubIcon, LinkedinIcon } from '../ui/SocialIcons';
import TiltCard3D from '../ui/TiltCard3D';

/**
 * Contact Section & Footer consolidating DevFolio's contact + footer architecture with Dhiresh's real links.
 */
export default function ContactSection({ onNavigate }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  return (
    <>
      <section id="contact" className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="gsap-reveal mx-auto max-w-2xl text-center">
            <span className="section-eyebrow">Get In Touch</span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              Let&apos;s Build Something Impactful
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Available for technical interviews, software engineering internships, and full-stack /
              AI collaborations.
            </p>
          </div>

          <div className="gsap-reveal mx-auto mt-12 max-w-2xl">
            <TiltCard3D maxTilt={4} className="p-6 sm:p-8">
              <div>
                <h3 className="font-display text-2xl font-bold text-[#0F172A]">
                  Direct Channels
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Prefer a direct message or quick repository review? Connect via any channel below.
                </p>

                <div className="mt-6 space-y-4">
                  {/* Email with copy */}
                  <div className="rounded-2xl border border-cyan-800/15 bg-white/75 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-800">
                          <Mail className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                            Gmail
                          </p>
                          <a
                            href={`mailto:${PERSONAL_INFO.email}`}
                            className="text-sm font-semibold text-[#0F172A] hover:text-cyan-800"
                          >
                            {PERSONAL_INFO.email}
                          </a>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="inline-flex items-center gap-1 rounded-lg border border-cyan-800/15 bg-white px-2.5 py-1.5 font-mono text-[11px] font-semibold text-slate-700 transition hover:border-cyan-500 hover:text-cyan-900 cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* LinkedIn */}
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-cyan-800/15 bg-white/75 p-4 transition hover:border-cyan-500/50 hover:bg-white"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 text-sky-800">
                        <LinkedinIcon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                          LinkedIn
                        </p>
                        <p className="text-sm font-semibold text-[#0F172A]">
                          /in/dhiresh-margaj-191530357
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-xs font-semibold text-cyan-800">Open →</span>
                  </a>

                  {/* GitHub */}
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-cyan-800/15 bg-white/75 p-4 transition hover:border-cyan-500/50 hover:bg-white"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900/10 text-[#0F172A]">
                        <GithubIcon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                          GitHub
                        </p>
                        <p className="text-sm font-semibold text-[#0F172A]">
                          github.com/Dhiresh3
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-xs font-semibold text-cyan-800">Open →</span>
                  </a>
                </div>
              </div>

              {/* Institution / Location footer note */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-cyan-900/10 pt-4 font-mono text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap className="h-4 w-4 text-cyan-700" />
                  {PERSONAL_INFO.institution}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-cyan-700" />
                  {PERSONAL_INFO.location}
                </span>
              </div>
            </TiltCard3D>
          </div>
        </div>
      </section>

      {/* Modern Unified Footer */}
      <footer className="relative border-t border-cyan-900/15 bg-white/55 py-10 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div>
            <p className="font-display text-lg font-bold text-[#0F172A]">
              {PERSONAL_INFO.fullName}
            </p>
            <p className="mt-1 font-mono text-xs text-slate-600">
              Thank you for visiting! · {PERSONAL_INFO.degree} · {PERSONAL_INFO.institution}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-900/15 bg-white/80 text-slate-700 transition hover:-translate-y-0.5 hover:border-cyan-500 hover:text-cyan-800"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-900/15 bg-white/80 text-slate-700 transition hover:-translate-y-0.5 hover:border-cyan-500 hover:text-cyan-800"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-900/15 bg-white/80 text-slate-700 transition hover:-translate-y-0.5 hover:border-cyan-500 hover:text-cyan-800"
            >
              <Mail className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label="Back to top"
              className="ml-2 inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#0F172A] px-3.5 font-mono text-xs font-semibold text-cyan-100 transition hover:bg-cyan-700 cursor-pointer"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
