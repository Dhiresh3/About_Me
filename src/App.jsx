import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/ui/Navbar';
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import CapabilitiesSection from './components/sections/CapabilitiesSection';
import JourneySection from './components/sections/JourneySection';
import ProjectsSection from './components/sections/ProjectsSection';
import CertificatesSection from './components/sections/CertificatesSection';
import PrinciplesBannerSection from './components/sections/PrinciplesBannerSection';
import ContactSection from './components/sections/ContactSection';
import DetailModals from './components/modals/DetailModals';

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = [
  'home',
  'about',
  'capabilities',
  'journey',
  'projects',
  'certificates',
  'contact',
];

/**
 * Root Portfolio Application orchestrating Lenis smooth scroll, GSAP ScrollTrigger reveals,
 * active-section spy, and interactive 3D/modal state.
 */
export default function App() {
  const lenisRef = useRef(null);
  const rootRef = useRef(null);
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  // Initialize Lenis smooth scrolling synchronized with GSAP ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis scroll while modal is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (selectedProject || selectedCertificate) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [selectedProject, selectedCertificate]);

  // GSAP ScrollTrigger reveals, staggered card entrances, timeline spine, and parallax
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.gsap-reveal').forEach((el) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.85,
          clearProps: 'transform,opacity',
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 95%',
            once: true,
          },
        });
      });

      gsap.utils.toArray('.gsap-stagger-grid').forEach((grid) => {
        const items = grid.querySelectorAll('.gsap-stagger-item');
        if (!items.length) return;
        gsap.from(items, {
          y: 32,
          opacity: 0,
          duration: 0.75,
          stagger: 0.12,
          clearProps: 'transform,opacity',
          ease: 'power3.out',
          scrollTrigger: {
            trigger: grid,
            start: 'top 94%',
            once: true,
          },
        });
      });

      gsap.utils.toArray('.gsap-timeline-item').forEach((item, index) => {
        gsap.from(item, {
          x: index % 2 === 0 ? -28 : 28,
          opacity: 0,
          duration: 0.75,
          clearProps: 'transform,opacity',
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 95%',
            once: true,
          },
        });
      });

      const spine = document.querySelector('.gsap-timeline-spine');
      if (spine) {
        gsap.fromTo(
          spine,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '#journey',
              start: 'top 65%',
              end: 'bottom 75%',
              scrub: true,
            },
          }
        );
      }

      gsap.utils.toArray('[data-parallax]').forEach((layer) => {
        const speed = parseFloat(layer.getAttribute('data-parallax') || '0.1');
        gsap.to(layer, {
          yPercent: speed * 120,
          ease: 'none',
          scrollTrigger: {
            trigger: layer.parentElement || layer,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    }, rootRef);

    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 300);

    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, []);

  // Active navigation scroll-spy
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-38% 0px -50% 0px',
        threshold: 0.01,
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((sectionId) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -86 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div ref={rootRef} className="bg-engineering-grid relative min-h-screen">
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main>
        <HeroSection onNavigate={handleNavigate} />
        <AboutSection />
        <CapabilitiesSection />
        <JourneySection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <CertificatesSection onSelectCertificate={setSelectedCertificate} />
        <PrinciplesBannerSection onNavigate={handleNavigate} />
        <ContactSection onNavigate={handleNavigate} />
      </main>

      <DetailModals
        selectedProject={selectedProject}
        onCloseProject={() => setSelectedProject(null)}
        selectedCertificate={selectedCertificate}
        onCloseCertificate={() => setSelectedCertificate(null)}
      />
    </div>
  );
}
