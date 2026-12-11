import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, CheckCircle2, Award, Video } from 'lucide-react';
import { GithubIcon } from '../ui/SocialIcons';

/**
 * Smooth modal transitions for inspecting project video demos and full-size certificates.
 */
export default function DetailModals({
  selectedProject,
  onCloseProject,
  selectedCertificate,
  onCloseCertificate,
}) {
  const isOpen = Boolean(selectedProject || selectedCertificate);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onCloseProject();
        onCloseCertificate();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onCloseProject, onCloseCertificate]);

  return (
    <AnimatePresence>
      {selectedProject && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onCloseProject}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="glass-card-strong relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl p-5 sm:p-8"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onCloseProject}
              aria-label="Close project modal"
              className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-xl border border-slate-900/15 bg-white/90 text-[#0F172A] shadow-sm transition hover:bg-slate-900 hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="pr-12">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-600/20 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-900">
                <Video className="h-3.5 w-3.5" />
                {selectedProject.category}
              </span>
              <h3 className="mt-2.5 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                {selectedProject.title}
              </h3>
              <p className="mt-1 font-mono text-xs font-medium text-cyan-800">
                {selectedProject.tagline}
              </p>
            </div>

            {/* Full Interactive Video Player */}
            <div className="mt-5 overflow-hidden rounded-2xl border border-cyan-900/20 bg-slate-950 shadow-xl">
              <video
                src={selectedProject.videoSrc}
                controls
                autoPlay
                playsInline
                className="aspect-video w-full"
              >
                Your browser does not support HTML5 video playback.
              </video>
            </div>

            {/* Metrics Bar */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {selectedProject.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-cyan-800/15 bg-white/80 px-4 py-3"
                >
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    {m.label}
                  </p>
                  <p className="mt-0.5 font-mono text-sm font-bold text-[#0F172A]">{m.value}</p>
                </div>
              ))}
            </div>

            {/* Architecture Summary & Highlights */}
            <div className="mt-6 space-y-4">
              <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                {selectedProject.summary}
              </p>

              <div className="rounded-2xl border border-cyan-800/15 bg-white/75 p-5">
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-900">
                  Architecture &amp; Engineering Highlights
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedProject.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer Tech Tags + GitHub Link */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-cyan-900/10 pt-5">
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-cyan-800/15 bg-white px-2.5 py-1 font-mono text-xs font-medium text-slate-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-4 py-2.5 font-mono text-xs font-semibold text-cyan-100 transition hover:bg-cyan-700"
              >
                <GithubIcon className="h-4 w-4" />
                <span>View Profile on GitHub</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}

      {selectedCertificate && (
        <motion.div
          key="cert-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onCloseCertificate}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedCertificate.title}
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="glass-card-strong relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-5 sm:p-7"
          >
            <button
              type="button"
              onClick={onCloseCertificate}
              aria-label="Close certificate preview"
              className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-xl border border-slate-900/15 bg-white/90 text-[#0F172A] shadow-sm transition hover:bg-slate-900 hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="pr-12">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-800">
                <Award className="h-4 w-4 text-cyan-600" />
                {selectedCertificate.issuer} · {selectedCertificate.date}
              </span>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-[#0F172A]">
                {selectedCertificate.title}
              </h3>
            </div>

            <div className="mt-5 overflow-hidden rounded-2xl border border-cyan-900/15 bg-white p-2 shadow-md">
              <img
                src={selectedCertificate.image}
                alt={selectedCertificate.title}
                className="max-h-[58vh] w-full rounded-xl object-contain"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm text-slate-700">{selectedCertificate.description}</p>
                <p className="mt-1 font-mono text-xs text-slate-500">
                  Credential: {selectedCertificate.credentialId}
                </p>
              </div>

              <a
                href={selectedCertificate.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-4 py-2.5 font-mono text-xs font-semibold text-cyan-100 transition hover:bg-cyan-700"
              >
                <span>Open Official Verification</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
