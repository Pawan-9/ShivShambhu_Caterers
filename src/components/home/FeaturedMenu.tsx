import Link from "next/link";
import { ArrowRight } from "lucide-react";

const cuisines = [
  {
    name: "Maharashtrian Traditional",
    tag: "Signature",
    dishes: ["Puran Poli & Katachi Amti", "Masale Bhaat", "Matki Usal & Batata Bhaji", "Kothimbir Vadi & Shrikhand"],
  },
  {
    name: "Punjabi Special",
    tag: "Crowd Favorite",
    dishes: ["Paneer Butter Masala / Tikka", "Dal Makhani & Dal Tadka", "Butter Naan & Tandoori Roti", "Veg Biryani & Boondi Raita"],
  },
  {
    name: "Gujarati & Marwadi",
    tag: "Pure Veg",
    dishes: ["Undhiyu / Sev Tamatar", "Dal Baati Churma", "Khaman Dhokla & Khandvi", "Kadhi, Khichdi & Farsan"],
  },
  {
    name: "South Indian Counters",
    tag: "Live Option",
    dishes: ["Crispy Masala Dosa", "Soft Idli & Medu Vada", "Authentic Sambar & Chutneys", "Uttapam & Filter Coffee"],
  },
  {
    name: "Indo-Chinese & Starters",
    tag: "Party Hit",
    dishes: ["Veg Manchurian & Paneer Chilli", "Hakka Noodles & Fried Rice", "Hara Bhara Kabab & Spring Rolls", "Hot & Sour / Manchow Soup"],
  },
  {
    name: "Sweets & Live Counters",
    tag: "Grand Finale",
    dishes: ["Hot Gulab Jamun & Jalebi", "Moong Dal Halwa & Rasmalai", "Pani Puri & Chaat Counter", "Ice Cream & Paan Counter"],
  },
];

export default function FeaturedMenu() {
  return (
    <section className="bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-dark">
            100% Pure Vegetarian
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold text-maroon-dark sm:text-5xl">
            Multi-Cuisine Specialties
          </h2>
          <p className="mt-4 text-base text-ink/75 sm:text-lg">
            Every menu is customizable to your family traditions, guest preferences,
            and per-plate budget.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cuisines.map((cuisine) => (
            <div
              key={cuisine.name}
              className="flex flex-col rounded-2xl border border-gold/25 bg-white p-7 shadow-sm transition-all duration-300 hover:border-gold hover:shadow-lg"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-heading text-xl font-bold text-maroon-dark">
                  {cuisine.name}
                </h3>
                <span className="shrink-0 rounded-full bg-cream-dark px-3 py-1 text-[11px] font-semibold text-maroon">
                  {cuisine.tag}
                </span>
              </div>

              <ul className="mt-5 space-y-2.5 border-t border-cream-dark pt-4 text-sm text-ink/80">
                {cuisine.dishes.map((dish) => (
                  <li key={dish} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                    <span>{dish}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 rounded-xl bg-maroon px-8 py-4 text-sm font-semibold text-cream shadow-lg transition hover:bg-maroon-dark sm:text-base"
          >
            <span>Explore Full Menu</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
