import { Award, ExternalLink, Maximize2 } from 'lucide-react';
import { CERTIFICATES } from '../../data/portfolioData';
import TiltCard3D from '../ui/TiltCard3D';

/**
 * Verified Certificates Gallery consolidating all 6 certificates and verification links from index.html.
 */
export default function CertificatesSection({ onSelectCertificate }) {
  return (
    <section id="certificates" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="gsap-reveal mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">Verified Credentials</span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            Certifications &amp; Workshops
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Click any certificate to inspect it in full resolution or verify directly with the
            issuing platform.
          </p>
        </div>

        <div className="gsap-stagger-grid mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATES.map((cert) => (
            <div key={cert.id} className="gsap-stagger-item flex">
              <TiltCard3D
                maxTilt={5}
                className="group w-full p-4 sm:p-5"
                innerClassName="flex flex-col justify-between"
              >
                <div>
                  {/* Certificate Image Preview */}
                  <button
                    type="button"
                    onClick={() => onSelectCertificate(cert)}
                    className="relative block w-full overflow-hidden rounded-xl border border-cyan-900/15 bg-white text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                  >
                    <img
                      src={cert.image}
                      alt={`${cert.title} certificate by ${cert.issuer}`}
                      loading="lazy"
                      className="aspect-[16/11] w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-slate-950/0 transition-colors duration-300 group-hover:bg-slate-950/15" />
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-[#0F172A]/85 px-2.5 py-1 font-mono text-[10px] font-semibold text-cyan-100 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <Maximize2 className="h-3 w-3" />
                      Preview
                    </span>
                  </button>

                  {/* Certificate Details */}
                  <div className="mt-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-cyan-800">
                      <span className="inline-flex items-center gap-1 font-semibold">
                        <Award className="h-3.5 w-3.5 text-cyan-600" />
                        {cert.issuer}
                      </span>
                      <span className="rounded-full border border-cyan-800/15 bg-cyan-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cyan-900">
                        {cert.category}
                      </span>
                    </div>

                    <div className="mt-2 flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg font-bold text-[#0F172A]">
                        {cert.title}
                      </h3>
                      <span className="shrink-0 font-mono text-[11px] text-slate-500">
                        {cert.date}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {cert.description}
                    </p>
                  </div>
                </div>

                {/* Credential Footer */}
                <div className="mt-5 flex items-center justify-between gap-2 border-t border-cyan-900/10 pt-3.5">
                  <span className="truncate font-mono text-[11px] text-slate-500">
                    {cert.credentialId}
                  </span>
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#0F172A] px-3 py-1.5 font-mono text-[11px] font-semibold text-cyan-100 transition hover:bg-cyan-700"
                  >
                    <span>Verify</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </TiltCard3D>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
