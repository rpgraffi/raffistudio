"use client";

import {
  prefersReducedMotion,
  usePrefersReducedMotion,
} from "@/hooks/usePrefersReducedMotion";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import Lenis from "lenis";
import { useEffect } from "react";

/** Module-level singleton — lets sibling components call {@link scrollToWithLenis} without context or prop-drilling. */
let _lenis: Lenis | null = null;

type LenisScrollToOptions = Parameters<Lenis["scrollTo"]>[1];

/** Scroll to a target via Lenis, keeping it in sync with the smooth-scroll loop.
 *  Falls back to native scroll when Lenis hasn't initialised yet. */
export function scrollToWithLenis(
  target: HTMLElement | number,
  options?: LenisScrollToOptions,
) {
  if (_lenis) {
    _lenis.scrollTo(target, options);
  } else if (target instanceof HTMLElement) {
    target.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  } else {
    window.scrollTo({
      top: target,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const shouldReduceMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) {
      _lenis = null;
      return;
    }

    const lenis = new Lenis();
    _lenis = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const rafCallback = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(rafCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(rafCallback);
      lenis.destroy();
      _lenis = null;
    };
  }, [shouldReduceMotion]);

  return <>{children}</>;
}
