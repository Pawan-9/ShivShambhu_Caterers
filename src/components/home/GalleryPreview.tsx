import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const previewImages = [
  { src: "/images/gallery/gallery-1.jpg", alt: "Traditional pure veg catering buffet spread" },
  { src: "/images/gallery/gallery-4.jpg", alt: "Wedding catering setup and presentation" },
  { src: "/images/gallery/gallery-5.jpg", alt: "Freshly prepared Indian vegetarian dishes" },
  { src: "/images/gallery/gallery-6.jpg", alt: "Grand event dining and live counters" },
];

export default function GalleryPreview() {
  return (
    <section className="bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-dark">
              Our Work
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-maroon-dark sm:text-5xl">
              Glimpses From Our Events
            </h2>
          </div>

          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 text-sm font-semibold text-maroon transition hover:text-maroon-dark"
          >
            <span>View Full Gallery</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {previewImages.map((img) => (
            <Link
              key={img.src}
              href="/gallery"
              className="group relative h-64 overflow-hidden rounded-2xl border border-gold/20 bg-white shadow-sm"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
