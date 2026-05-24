"use client";

import { useAutoplayEmbla } from "@/hooks/useAutoplayEmbla";
import React from "react";
import { IPhoneFrame } from "./IPhoneFrame";

interface IPhoneCarouselProps {
  images: { src: string; alt: string }[];
  className?: string;
  phoneClassName?: string;
  showDynamicIsland?: boolean;
}

export const IPhoneCarousel: React.FC<IPhoneCarouselProps> = ({
  images,
  className = "",
  phoneClassName = "",
  showDynamicIsland = true,
}) => {
  const [emblaRef] = useAutoplayEmbla(
    {
      align: "center",
      dragFree: true,
      skipSnaps: false,
      loop: true,
    },
    { delay: 3000, stopOnInteraction: false },
  );

  return (
    <div className={`w-full ${className}`}>
      <div
        className="overflow-hidden h-[55vh] md:h-auto mask-[linear-gradient(to_bottom,black_60%,transparent)] md:mask-none"
        ref={emblaRef}
      >
        <div className="flex items-start md:items-center">
          {images.map((image, index) => (
            <div
              key={index}
              className="shrink-0 grow-0 basis-[70%] md:basis-auto pl-4 md:pl-8 min-w-0"
            >
              <IPhoneFrame
                src={image.src}
                alt={image.alt}
                className={`w-full h-auto md:w-auto md:h-[500px] ${phoneClassName}`}
                showDynamicIsland={showDynamicIsland}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
