import Link from "next/link";
import {
  UtensilsCrossed,
  Heart,
  Flame,
  Building2,
  PartyPopper,
  Home,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: Heart,
    title: "Shaadi & Receptions",
    desc: "Grand pure-veg wedding feasts with traditional Maharashtrian, Punjabi, Gujarati & Marwadi menus and full buffet management.",
  },
  {
    icon: UtensilsCrossed,
    title: "Haldi & Pre-Wedding",
    desc: "Vibrant, freshly prepared daytime spreads, snacks, chaat counters, and authentic thalis for Haldi, Mehendi & Sangeet.",
  },
  {
    icon: Flame,
    title: "Katha, Puja & Housewarming",
    desc: "Satvik, 100% pure-veg meals prepared with strict hygiene and devotion for Satyanarayan Puja, Vastu Shanti & religious gatherings.",
  },
  {
    icon: Home,
    title: "Society Functions",
    desc: "Seamless bulk catering for 50 to 500+ residents across Pune housing societies — festivals, annual dinners & cultural nights.",
  },
  {
    icon: PartyPopper,
    title: "Birthday & Family Parties",
    desc: "Crowd-favorite starters, Chinese, South Indian & Special Thali packages loved by both kids and elders.",
  },
  {
    icon: Building2,
    title: "Corporate Events",
    desc: "Punctual, hygienic, and neatly served executive lunches, seminars, office inaugurations, and annual meets across Pune.",
  },
];

export default function ServicesGrid() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-dark">
            Every Occasion Covered
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold text-maroon-dark sm:text-5xl">
            Our Catering Services
          </h2>
          <p className="mt-4 text-base text-ink/75 sm:text-lg">
            Aapke har khaas mauke ka swaad, hamari zimmedari — fresh ingredients,
            experienced chefs, and on-time service.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group rounded-2xl border border-gold/20 bg-cream/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:bg-white hover:shadow-xl"
            >
              <div className="flex h-13 w-13 h-12 w-12 items-center justify-center rounded-xl bg-maroon text-gold-light transition-colors group-hover:bg-gold group-hover:text-maroon-dark">
                <Icon className="h-6 w-6" />
              </div>

              <h3 className="mt-5 font-heading text-xl font-bold text-maroon-dark">
                {title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-ink/75">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-xl border border-maroon/30 bg-white px-7 py-3.5 text-sm font-semibold text-maroon transition hover:bg-maroon hover:text-cream"
          >
            <span>View All Services</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
