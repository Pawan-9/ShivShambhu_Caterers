import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Leaf, Clock, Award, ArrowRight } from "lucide-react";

const pillars = [
  {
    icon: ShieldCheck,
    title: "Hygienic Cooking",
    desc: "Clean kitchen practices, fresh utensils, and disciplined food handling at every event.",
  },
  {
    icon: Leaf,
    title: "Fresh Ingredients",
    desc: "Hand-picked vegetables, quality spices, and authentic pure-veg preparation.",
  },
  {
    icon: Clock,
    title: "On-Time Service",
    desc: "Buffet setup and hot food service ready before your first guest arrives.",
  },
  {
    icon: Award,
    title: "Contract-Basis Orders",
    desc: "Flexible catering contracts for weddings, societies, and recurring corporate events.",
  },
];

export default function AboutPreview() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        {/* Visual Side */}
        <div className="relative">
          <div className="relative h-[380px] overflow-hidden rounded-2xl shadow-xl sm:h-[460px]">
            <Image
              src="/images/gallery/gallery-1.jpg"
              alt="Shri Shivshambhu Caterers pure veg event spread"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-maroon-dark/70 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-gold/30 bg-maroon-dark/90 p-4 text-cream backdrop-blur-sm">
              <p className="font-heading text-lg font-bold text-gold-light">
                Led by Mr. Dinesh Pandey
              </p>
              <p className="mt-0.5 text-xs text-cream/80">
                Serving authentic vegetarian feasts from Hadapsar, Pune for over 20 years.
              </p>
            </div>
          </div>
        </div>

        {/* Copy Side */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-dark">
            Our Story &amp; Promise
          </p>

          <h2 className="mt-3 font-heading text-3xl font-bold leading-tight text-maroon-dark sm:text-5xl">
            20+ Years of Trust, Taste &amp; Pure Veg Tradition
          </h2>

          <p className="mt-5 text-base leading-relaxed text-ink/80">
            At <strong className="text-maroon">Shri Shivshambhu Caterers</strong>,
            every celebration is treated like family. Whether it is a traditional
            Pujari-style Katha meal for 50 guests or a grand 500+ guest wedding
            reception, we bring consistent taste, generous hospitality, and
            stress-free execution.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {pillars.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-xl border border-gold/20 bg-cream/70 p-4"
              >
                <div className="flex items-center gap-2.5 text-maroon">
                  <Icon className="h-5 w-5 text-gold-dark" />
                  <h3 className="font-heading text-base font-bold text-maroon-dark">
                    {title}
                  </h3>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-ink/75">{desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-xl bg-maroon px-7 py-3.5 text-sm font-semibold text-cream shadow-md transition hover:bg-maroon-dark"
            >
              <span>Read Our Full Story</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
