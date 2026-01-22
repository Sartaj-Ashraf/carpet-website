"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

const slides = [
  {
    id: 1,
    title: "Experience the Art of Rest with Our Premium Beddings",
    subtitle:
      "Ajaz Furnishers transforms your bedroom into a sanctuary of comfort with our luxurious bedding collection.",
    image: "/cozy-bedroom-with-soft-bedding-and-warm-lighting.webp",
    cta: "Explore Bedding",
    href: "/gallery?page=1&limit=12&type=bedding",
  },
  {
    id: 2,
    title: "Make Your Home Cozy with Beautiful Carpets",
    subtitle:
      "Add warmth, texture, and sophistication to your home with our exquisite collection of carpets.",
    image: "/hero-carpet-banner-image.webp",
    cta: "View Carpets Collection",
    href: "/gallery?page=1&limit=12&type=carpets",
  },
  {
    id: 3,
    title: "Aijaz Furnishers | Your Home Decor Partner",
    subtitle:
      "Discover our curated collection of soft furnishings designed for ultimate comfort and style.",
    image: "/elegant-living-room-with-curtains-and-cushions.webp",
    cta: "View Collections",
    href: "/gallery",
  },
];

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isClient, setIsClient] = useState(false);

  // Start auto-rotation after hydration
  useEffect(() => {
    setIsClient(true);
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const activeSlide = slides[currentSlide];

  return (
    <div className="relative h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden bg-secondary/20">
      {/* Only render the active slide */}
      <div key={activeSlide.id} className="absolute inset-0 transition-opacity duration-500 opacity-100">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/50" />

        {/* Optimized hero image */}
        <Image
          src={activeSlide.image}
          alt={activeSlide.title}
          fill
          priority={!isClient || currentSlide === 0} // Preload only first render
          sizes="100vw"
          style={{ objectFit: "cover" }}
        />

        {/* Text content */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center drop-shadow-[2px_2px_8px_gray]">
            <h1 className="font-serif text-2xl md:text-4xl lg:text-5xl font-semibold text-primary-foreground mb-4 md:mb-6 max-w-4xl mx-auto leading-tight text-balance">
              {activeSlide.title}
            </h1>
            <p className="text-base md:text-lg text-muted mb-8 max-w-2xl mx-auto leading-relaxed text-pretty">
              {activeSlide.subtitle}
            </p>
            <Link
              href={activeSlide.href}
              prefetch={false}
              className="inline-block bg-[#d2af5d] text-white px-8 py-3 rounded-full font-medium shadow-md hover:scale-105 transition-transform duration-200"
            >
              {activeSlide.cta}
            </Link>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <Button
        variant="ghost"
        size="icon"
        aria-label="Previous slide"
        className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 bg-background/60 hover:bg-background/80 rounded-full shadow-md transition-all duration-200 w-7 h-7 md:w-8 md:h-8"
        onClick={prevSlide}
      >
        <ChevronLeft className="h-3 w-3 md:h-4 md:w-4 text-gray-700" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        aria-label="Next slide"
        className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 bg-background/60 hover:bg-background/80 rounded-full shadow-md transition-all duration-200 w-7 h-7 md:w-8 md:h-8"
        onClick={nextSlide}
      >
        <ChevronRight className="h-3 w-3 md:h-4 md:w-4 text-gray-700" />
      </Button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`w-4 h-4 rounded-full transition-all ${
              index === currentSlide ? "bg-foreground w-8" : "bg-foreground/30"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
