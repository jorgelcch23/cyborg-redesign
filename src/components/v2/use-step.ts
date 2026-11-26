"use client";

import { useEffect, useState } from "react";
import { useInView, useReducedMotion } from "@/lib/use-in-view";

/**
 * A looping step counter for the v2 figures. Starts once the figure is on
 * screen; under reduced motion it parks on the last (complete) step.
 */
export function useStep(count: number, delay: number | ((step: number) => number)) {
  const [ref, inView] = useInView<HTMLDivElement>();
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!inView || reduced) return;
    const ms = typeof delay === "function" ? delay(step) : delay;
    const id = setTimeout(() => setStep((s) => (s + 1) % count), ms);
    return () => clearTimeout(id);
    // delay is a literal or a pure function of step
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduced, step, count]);

  return [ref, reduced ? count - 1 : step] as const;
}
