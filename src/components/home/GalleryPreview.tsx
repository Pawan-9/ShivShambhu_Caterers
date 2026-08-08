import Link from "next/link";

const previewImages = [
  "/images/gallery/gallery-1.jpg",
  "/images/gallery/gallery-4.jpg",
  "/images/gallery/gallery-5.jpg",
  "/images/gallery/gallery-6.jpg",
];

export default function GalleryPreview() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-14">
          <p className="text-gold font-semibold uppercase tracking-[0.3em]">Our Work</p>
          <h2 className="mt-3 text-4xl font-bold text-maroon md:text-5xl">Glimpses From Our Events</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {previewImages.map((src) => (
            <div key={src} className="overflow-hidden rounded-2xl shadow-md">
              <img src={src} alt="Catering event" className="h-56 w-full object-cover transition duration-300 hover:scale-105" />
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/gallery" className="inline-block rounded-full bg-maroon px-8 py-3 font-semibold text-cream hover:opacity-90">View Full Gallery</Link>
        </div>
      </div>
    </section>
  );
}
