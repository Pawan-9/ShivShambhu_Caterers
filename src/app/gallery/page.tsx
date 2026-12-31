"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

const images = [
  { src: "/images/gallery/gallery-1.jpg", alt: "Buffet setup with chafing dishes", caption: "Hygienic Pure-Veg Buffet Setup" },
  { src: "/images/gallery/gallery-2.jpg", alt: "Guests at a catered event", caption: "Family & Wedding Dining Experience" },
  { src: "/images/gallery/gallery-3.jpg", alt: "Round table event setup", caption: "Organized Banquet & Table Service" },
  { src: "/images/gallery/gallery-4.jpg", alt: "Decorated buffet counter", caption: "Festive Decorated Food Counters" },
  { src: "/images/gallery/gallery-5.jpg", alt: "Premium buffet counter with staff", caption: "Uniformed Hospitality Staff" },
  { src: "/images/gallery/gallery-6.jpg", alt: "Catering staff serving food", caption: "Attentive On-Time Guest Service" },
  { src: "/images/gallery/gallery-7.jpg", alt: "Catering event celebration", caption: "Pune Weddings & Society Functions" },
];

export default function GalleryPage() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handlePrev = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % images.length);
  };

  return (
    <main className="min-h-screen bg-cream pt-28 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-dark">
            Our Work
          </p>
          <h1 className="mt-3 font-heading text-4xl font-bold text-maroon-dark sm:text-5xl">
            Event Gallery
          </h1>
          <p className="mt-4 text-base text-ink/75 sm:text-lg">
            Real glimpses from our weddings, haldi ceremonies, housewarmings,
            and society functions across Pune. Click any photo to zoom.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((img, idx) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group relative h-72 overflow-hidden rounded-2xl border border-gold/25 bg-white text-left shadow-sm transition hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-gold"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-4">
                <p className="text-sm font-medium text-white">{img.caption}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/quote"
            className="inline-flex items-center gap-2 rounded-xl bg-maroon px-7 py-3.5 text-sm font-semibold text-cream shadow-md transition hover:bg-maroon-dark sm:text-base"
          >
            <span>Book Us for Your Upcoming Event</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setSelectedIndex(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            aria-label="Close lightbox"
            className="absolute right-5 top-5 rounded-full bg-white/15 p-2.5 text-white transition hover:bg-white/25"
          >
            <X className="h-6 w-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label="Previous photo"
            className="absolute left-4 rounded-full bg-white/15 p-3 text-white transition hover:bg-white/25"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div
            className="relative max-h-[82vh] w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-[65vh] w-full overflow-hidden rounded-2xl sm:h-[75vh]">
              <Image
                src={images[selectedIndex].src}
                alt={images[selectedIndex].alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <p className="mt-3 text-center text-sm font-medium text-white/90">
              {images[selectedIndex].caption} ({selectedIndex + 1} / {images.length})
            </p>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label="Next photo"
            className="absolute right-4 rounded-full bg-white/15 p-3 text-white transition hover:bg-white/25"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </main>
  );
}
