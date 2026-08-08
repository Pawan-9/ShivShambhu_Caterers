const images = [
  { src: "/images/gallery/gallery-1.jpg", alt: "Buffet setup with chafing dishes" },
  { src: "/images/gallery/gallery-2.jpg", alt: "Guests at a catered event" },
  { src: "/images/gallery/gallery-3.jpg", alt: "Round table event setup" },
  { src: "/images/gallery/gallery-4.jpg", alt: "Decorated buffet counter" },
  { src: "/images/gallery/gallery-5.jpg", alt: "Premium buffet counter with staff" },
  { src: "/images/gallery/gallery-6.jpg", alt: "Catering staff serving food" },
   { src: "/images/gallery/gallery-7.jpg", alt: "Catering event" },
];

export default function GalleryPage() {
  return (
    <main className="pt-24 pb-20 bg-white min-h-screen">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-14">
          <p className="text-gold font-semibold uppercase tracking-[0.3em]">Our Work</p>
          <h1 className="mt-3 text-4xl md:text-5xl font-bold text-maroon">Event Gallery</h1>
          <p className="mt-5 max-w-2xl mx-auto text-lg text-gray-600">A glimpse of our catering setups from real weddings, receptions, and celebrations.</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((img) => (
            <div key={img.src} className="overflow-hidden rounded-2xl shadow-md">
              <img src={img.src} alt={img.alt} className="h-64 w-full object-cover transition duration-300 hover:scale-105" />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}