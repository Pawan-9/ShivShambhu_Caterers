import Link from "next/link";

const items = [
  "Maharashtrian Thali",
  "Punjabi Special",
  "South Indian",
  "Chinese",
  "Desserts & Sweets",
  "Live Counters",
];

export default function FeaturedMenu() {
  return (
    <section className="bg-cream py-20">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center text-4xl font-bold text-maroon">
          Featured Menu
        </h2>

        <p className="mt-4 text-center text-gray-700">
          Choose from our most popular catering options.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item}
              className="rounded-xl bg-white p-6 text-center shadow-md transition hover:shadow-xl"
            >
              <h3 className="text-xl font-semibold text-maroon">
                {item}
              </h3>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/menu"
            className="rounded-lg bg-maroon px-6 py-3 text-sm sm:px-8 sm:py-4 sm:text-base font-semibold text-cream hover:opacity-90"
          >
            View Full Menu
          </Link>
        </div>
      </div>
    </section>
  );
}