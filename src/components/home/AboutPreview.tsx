import Link from "next/link";

export default function AboutPreview() {
  return (
    <section className="bg-[#FAF7F2] py-20">
      <div className="mx-auto max-w-6xl px-6 grid gap-12 md:grid-cols-2 items-center">
        <div>
          <p className="text-gold font-semibold uppercase tracking-widest">
            About Us
          </p>

          <h2 className="mt-3 text-4xl font-bold text-maroon">
            20+ Years of Delicious Catering Experience
          </h2>

          <p className="mt-6 text-gray-700 leading-8">
            Shri Shivshambhu Caterers has been serving weddings,
            receptions, birthdays, corporate events and family functions
            across Pune with authentic taste, quality ingredients and
            professional service.
          </p>

          <p className="mt-4 text-gray-700 leading-8">
            From Maharashtrian traditional meals to Punjabi, South Indian
            and Chinese cuisine, we prepare every event with care and
            attention to detail.
          </p>

          <Link
            href="/about"
            className="mt-8 inline-block rounded-lg bg-maroon px-6 py-3 font-semibold text-cream hover:opacity-90"
          >
            Learn More
          </Link>
        </div>

        <div className="rounded-2xl bg-maroon p-10 text-center text-cream shadow-xl">
          <h3 className="text-3xl font-bold">Why Choose Us?</h3>

          <ul className="mt-6 space-y-4 text-lg">
            <li>✔ 20+ Years Experience</li>
            <li>✔ Hygienic Food Preparation</li>
            <li>✔ Professional Staff</li>
            <li>✔ Affordable Packages</li>
            <li>✔ On-Time Service</li>
          </ul>
        </div>
      </div>
    </section>
  );
}