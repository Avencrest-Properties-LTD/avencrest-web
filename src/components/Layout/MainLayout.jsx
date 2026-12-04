import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './Navbar';
import Footer from './Footer';

gsap.registerPlugin(ScrollTrigger);

/**
 * Collects stagger targets inside a section: uses explicit [data-reveal-item]
 * markers when present, otherwise expands container children and grids.
 */
function getSectionRevealTargets(section) {
  const explicit = section.querySelectorAll('[data-reveal-item]');
  if (explicit.length) return Array.from(explicit);

  const container = section.firstElementChild;
  if (!container) return [section];

  const targets = [];
  Array.from(container.children).forEach((child) => {
    if (child.classList.contains('grid') && child.children.length > 1) {
      targets.push(...Array.from(child.children));
    } else {
      targets.push(child);
    }
  });

  return targets.length ? targets : [section];
}

/**
 * Shared page shell wrapping every route with Navbar, Footer,
 * automatic scroll-to-top, and site-wide staggered scroll-reveal animations.
 */
export default function MainLayout() {
  const { pathname } = useLocation();
  const mainRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  useEffect(() => {
    const root = mainRef.current;
    if (!root) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    let ctx;
    let observer;

    const initReveal = () => {
      const sections = Array.from(root.querySelectorAll('section'));
      if (!sections.length) return false;

      // Skip the first section if it sits at the top of the viewport (hero banner)
      const scrollSections = sections.filter((section, idx) => {
        if (idx === 0 && section.getBoundingClientRect().top < window.innerHeight * 0.5) {
          return false;
        }
        return true;
      });

      ctx = gsap.context(() => {
        scrollSections.forEach((section) => {
          const targets = getSectionRevealTargets(section);
          if (!targets.length) return;

          gsap.from(targets, {
            y: 24,
            opacity: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 85%',
              once: true,
            },
          });
        });
      }, root);

      ScrollTrigger.refresh();
      return true;
    };

    if (!initReveal()) {
      observer = new MutationObserver(() => {
        if (initReveal()) {
          observer.disconnect();
        }
      });
      observer.observe(root, { childList: true, subtree: true });
    }

    return () => {
      observer?.disconnect();
      ctx?.revert();
    };
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-surface font-sans text-ink">
      <Navbar />
      <main ref={mainRef} className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
