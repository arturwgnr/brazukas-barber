// Counted page scroll lock. Several layers (mobile menu, full gallery, lightbox) can be
// open at once; the page only unlocks when the last one closes. overflow: hidden keeps
// the scroll position, so closing a layer returns the user exactly where they were.
let locks = 0;

export function lockScroll() {
  locks += 1;
  document.body.classList.add('no-scroll');
  let released = false;
  return function unlock() {
    if (released) return;
    released = true;
    locks = Math.max(0, locks - 1);
    if (locks === 0) document.body.classList.remove('no-scroll');
  };
}

// Keeps Tab / Shift+Tab inside `container` while it is open.
export function trapFocus(container, event) {
  if (event.key !== 'Tab' || !container) return;
  const focusable = [...container.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter(
    (el) => el.offsetParent !== null
  );
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}
