"use client";

import Image from "next/image";
import { useCallback, useState, type MouseEvent } from "react";

type LifterImageCarouselProps = {
  images: string[];
  alt: string;
  /** Outer frame — must match non-carousel layout (aspect-square, borders, etc.) */
  frameClassName: string;
  sizes: string;
};

export function LifterImageCarousel({
  images,
  alt,
  frameClassName,
  sizes,
}: LifterImageCarouselProps) {
  const [index, setIndex] = useState(0);
  const count = images.length;
  const safeIndex = count > 0 ? index % count : 0;

  const goNext = useCallback(
    (e: MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();
      e.stopPropagation();
      if (count < 2) return;
      setIndex((i) => (i + 1) % count);
    },
    [count],
  );

  if (count === 0) return null;

  if (count === 1) {
    return (
      <div className={frameClassName}>
        <Image
          src={images[0]}
          alt={alt}
          fill
          className="object-cover transition group-hover:scale-[1.02]"
          sizes={sizes}
        />
      </div>
    );
  }

  return (
    <div className={frameClassName}>
      <Image
        src={images[safeIndex]}
        alt={`${alt} — photo ${safeIndex + 1} of ${count}`}
        fill
        className="object-cover transition group-hover:scale-[1.02]"
        sizes={sizes}
      />
      <p className="pointer-events-none absolute bottom-2 left-2 z-10 max-w-[65%] text-left text-xs font-medium text-white/95 drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)] sm:bottom-3 sm:left-3 sm:max-w-[70%] sm:text-sm">
        Some of our lifters
      </p>
      <button
        type="button"
        onClick={goNext}
        aria-label="Next photo"
        className="absolute bottom-2 right-2 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white shadow-md backdrop-blur-sm transition hover:bg-black/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 sm:bottom-3 sm:right-3 sm:h-10 sm:w-10"
      >
        <span aria-hidden className="text-lg leading-none">
          ›
        </span>
      </button>
    </div>
  );
}
