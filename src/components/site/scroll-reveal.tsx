"use client";

import { useEffect } from "react";

/*
 * Scroll reveal for the v1 site. Any element with a `data-reveal` attribute
 * rises into place the first time it scrolls into view; pages only add the
 * attribute, so server components stay server components.
 *
 * - It runs on the Web Animations API and never touches the DOM's attributes
 *   or styles, so it cannot disturb hydration or the elements' own
 *   transitions, and once an element has landed nothing is left behind.
 * - Nothing is hidden in the server HTML. Only elements still below the fold
 *   when this runs are held back, so the first screen never blinks and the
 *   page reads fine without JavaScript.
 * - Elements that enter together (a row of cards, a heading and its lead) are
 *   staggered by position, so they arrive top to bottom, left to right.
 * - Reduced motion: nothing is held back or moved.
 */
const KEYFRAMES: Keyframe[] = [
  { opacity: 0, transform: "translate3d(0, 40px, 0)" },
  { opacity: 1, transform: "none" },
];
const TIMING: KeyframeAnimationOptions = { duration: 950, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "backwards" };
const STAGGER = 70;
const MAX_STAGGER = 5;
const SELECTOR = "[data-reveal]";

export function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const seen = new WeakSet<Element>();
    const held = new Map<Element, Animation>();

    const io = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
          .forEach((e, i) => {
            io.unobserve(e.target);
            const anim = held.get(e.target);
            held.delete(e.target);
            if (!anim) return;
            anim.effect?.updateTiming({ delay: Math.min(i, MAX_STAGGER) * STAGGER });
            anim.play();
          });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    const scan = () => {
      const fold = window.innerHeight;
      document.querySelectorAll(SELECTOR).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        // already on screen, or scrolled past (or not rendered at this size): leave it be
        const r = el.getBoundingClientRect();
        if (r.top < fold || (r.width === 0 && r.height === 0)) return;
        const anim = el.animate(KEYFRAMES, TIMING);
        anim.pause();
        held.set(el, anim);
        io.observe(el);
      });
    };

    scan();

    // client-side navigation brings in new pages: pick up their elements too
    let frame = 0;
    const mo = new MutationObserver((records) => {
      const added = records.some((r) =>
        Array.from(r.addedNodes).some((n) => n instanceof Element && (n.matches(SELECTOR) || n.querySelector(SELECTOR))),
      );
      if (!added) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(scan);
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(frame);
      held.forEach((a) => a.cancel());
    };
  }, []);

  return null;
}
