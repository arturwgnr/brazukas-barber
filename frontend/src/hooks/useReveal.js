import { useEffect } from 'react';

// Marks every [data-reveal] element once with a [data-visible] attribute when it enters the viewport.
// An attribute (not a class) is used on purpose: React rewrites className on re-render
// (e.g. a card becoming .is-active), which would wipe a class added outside React.
// A MutationObserver picks up elements added later (tab changes, language switch, lightbox).
// CSS handles the animation itself (styles/base/motion.css).
export function useReveal() {
  useEffect(() => {
    const reveal = (el) => el.setAttribute('data-visible', '');

    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('[data-reveal]').forEach(reveal);
      return undefined;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.1 }
    );

    const observed = new WeakSet();
    const scan = () =>
      document.querySelectorAll('[data-reveal]:not([data-visible])').forEach((el) => {
        if (observed.has(el)) return;
        observed.add(el);
        io.observe(el);
      });

    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
}
