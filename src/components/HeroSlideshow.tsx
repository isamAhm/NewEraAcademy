"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { HeroSparkles } from "@/components/HeroSparkles";
import { WavyBottom } from "@/components/WavyBottom";

type HeroSlideshowProps = {
  title?: string;
  intro?: string;
  className?: string;
};

const SLIDESHOW_IMAGES = [
  {
    src: "/images/neweraacademy_children_playing.jpg",
    alt: "New Era Academy - Children Playing",
  },
  {
    src: "/images/neweraacademy_children_playing2.jpeg",
    alt: "New Era Academy - Children Playing Together",
  },
  {
    src: "/images/neweraacdemy_childern_classroom.jpeg",
    alt: "New Era Academy - Children in Classroom",
  },
];

/**
 * Full-bleed photo banner with slideshow functionality for the home page.
 * Features auto-advancing slides, navigation arrows, and slide indicators.
 */
export function HeroSlideshow({
  title,
  intro,
  className = "",
}: HeroSlideshowProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-advance slideshow every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDESHOW_IMAGES.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const goToNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % SLIDESHOW_IMAGES.length);
  };

  const goToPrevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + SLIDESHOW_IMAGES.length) % SLIDESHOW_IMAGES.length
    );
  };

  return (
    <section
      className={`relative left-1/2 right-1/2 -mx-[50vw] w-screen overflow-hidden ${className}`}
    >
      {/* Slideshow Images */}
      {SLIDESHOW_IMAGES.map((image, index) => (
        <Image
          key={image.src}
          src={image.src}
          alt={image.alt}
          fill
          sizes="100vw"
          className={`object-cover object-[50%_45%] transition-opacity duration-1000 ${index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          priority={index === 0}
        />
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={goToPrevSlide}
        className="absolute left-4 top-1/2 z-30 -translate-y-1/2 rounded-full bg-white/20 p-3 backdrop-blur-sm transition-all hover:bg-white/30 focus:outline-none focus:ring-2 focus:ring-white/50"
        aria-label="Previous slide"
      >
        <svg
          className="h-6 w-6 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>

      <button
        onClick={goToNextSlide}
        className="absolute right-4 top-1/2 z-30 -translate-y-1/2 rounded-full bg-white/20 p-3 backdrop-blur-sm transition-all hover:bg-white/30 focus:outline-none focus:ring-2 focus:ring-white/50"
        aria-label="Next slide"
      >
        <svg
          className="h-6 w-6 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-24 left-1/2 z-30 flex -translate-x-1/2 gap-2">
        {SLIDESHOW_IMAGES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all ${index === currentSlide
              ? "w-8 bg-white"
              : "w-2 bg-white/50 hover:bg-white/75"
              }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Scrim: darker on the left so the white copy stays readable, plus a
          bottom fade to keep the badge row legible over busy photos. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
      />

      {/* Wavy bottom design */}
      <WavyBottom
        color="#ffffff"
        className="z-20"
      />

      <HeroSparkles />

      <div className="relative mx-auto flex min-h-[520px] max-w-6xl flex-col justify-center px-4 py-20 sm:min-h-[580px] sm:px-6 lg:min-h-[640px]">
        <div className="max-w-2xl">
          {title && (
            <h1 className="font-heading text-3xl font-semibold leading-tight text-white drop-shadow-sm sm:text-4xl lg:text-5xl">
              {title}
            </h1>
          )}
          {intro && (
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
              {intro}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
