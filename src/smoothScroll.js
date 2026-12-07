// Eased mouse-wheel / trackpad scrolling for the public site (not the admin).
// Touch devices keep their own native momentum scrolling.
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

let lenis = null;

export function startSmoothScroll() {
  if (lenis || typeof window === 'undefined') return () => {};
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};

  lenis = new Lenis({
    autoRaf: true,
    lerp: 0.09, // lower = glides longer
    wheelMultiplier: 1,
    smoothWheel: true,
    anchors: true
  });

  // Pause the page while a drawer, cart or lightbox is open (they add body.drawer-open),
  // so the page behind stays put and the panel scrolls on its own.
  const syncLock = () => {
    if (document.body.classList.contains('drawer-open')) lenis.stop();
    else lenis.start();
  };
  const observer = new MutationObserver(syncLock);
  observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  syncLock();

  return () => {
    observer.disconnect();
    lenis?.destroy();
    lenis = null;
  };
}

// Scroll to the top of the page: instantly (route changes) or with a glide (back-to-top button).
export function scrollToTop({ immediate = false } = {}) {
  if (lenis) {
    lenis.scrollTo(0, { immediate, force: true });
  } else {
    window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' });
  }
}
