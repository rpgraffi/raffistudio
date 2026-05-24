"use client";

import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";

type EmblaOptions = Parameters<typeof useEmblaCarousel>[0];
type AutoplayOptions = Parameters<typeof Autoplay>[0];

export function useAutoplayEmbla(
  options: EmblaOptions,
  autoplayOptions: AutoplayOptions,
) {
  return useEmblaCarousel(options, [Autoplay(autoplayOptions)]);
}
