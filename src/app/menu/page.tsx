"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, CheckCircle2, MessageCircle, ArrowRight, X, UtensilsCrossed } from "lucide-react";

const thaliPackages = [
  {
    name: "Basic Thali",
    hindi: "बेसिक थाली",
    price: "₹190",
    popular: false,
    desc: "Ideal for Katha, Puja, Society Functions & Intimate Gatherings (50–500+ guests).",
    items: [
      "Dal Tadka / Dal Fry",
      "Seasonal Veg Sabzi",
      "Fresh Roti / Hot Puri",
      "Steamed Rice / Jeera Rice",
      "Fresh Green Salad",
      "Roasted / Fried Papad",
      "Drinking Water Included",
    ],
  },
  {
    name: "Special Thali",
    hindi: "स्पेशल थाली",
    price: "₹240",
    popular: true,
    desc: "Most popular for Haldi, Birthdays, Engagements & Family Celebrations.",
    items: [
      "All Basic Thali items included",
      "Special Paneer Dish (Matar / Butter Masala)",
      "Traditional Sweet (Gulab Jamun / Halwa)",
      "Fresh Dahi / Boondi Raita",
      "Special Gravy / Dry Veg Sabzi",
      "Masala Vanga / Special Seasonal Dish",
      "Hygienic Buffet Setup & Drinking Water",
    ],
  },
];

const menuCategories: Record<string, string[]> = {
  Maharashtrian: [
    "Puran Poli & Katachi Amti",
    "Masale Bhaat",
    "Masala Vanga (Bharli Vangi)",
    "Matki Usal",
    "Batata Bhaji",
    "Kothimbir Vadi",
    "Alu Vadi",
    "Varan Bhaat & Toop",
    "Shrikhand / Amrakhand",
    "Sol Kadhi",
  ],
  Punjabi: [
    "Paneer Butter Masala",
    "Matar Paneer",
    "Paneer Tikka Masala",
    "Veg Kolhapuri",
    "Mix Veg Handi",
    "Dal Makhani",
    "Dal Tadka",
    "Butter Naan / Tandoori Roti",
    "Veg Pulao / Jeera Rice",
    "Boondi Raita",
  ],
  "Gujarati & Marwadi": [
    "Dal Baati Churma",
    "Sev Tamatar",
    "Gatte Ki Sabzi",
    "Undhiyu",
    "Khaman Dhokla",
    "Khandvi",
    "Gujarati Kadhi & Khichdi",
    "Farsan & Kachori",
    "Jalebi & Fafda",
    "Chaas (Masala Buttermilk)",
  ],
  "South Indian": [
    "Crispy Masala Dosa (Live)",
    "Mysore Masala Dosa",
    "Soft Idli Sambar",
    "Medu Vada",
    "Onion Tomato Uttapam",
    "Coconut & Tomato Chutney",
    "Lemon Rice",
    "Curd Rice",
  ],
  "Indo-Chinese & Starters": [
    "Veg Manchurian (Dry / Gravy)",
    "Paneer Chilli",
    "Veg Hakka Noodles",
    "Veg Fried Rice",
    "Hara Bhara Kabab",
    "Crispy Veg Spring Rolls",
    "Paneer Pakoda",
    "Manchow / Tomato Soup",
  ],
  "Sweets & Live Counters": [
    "Hot Gulab Jamun",
    "Moong Dal Halwa",
    "Gajar Halwa",
    "Rasmalai / Rasgulla",
    "Hot Jalebi Counter",
    "Pani Puri & Chaat Live Counter",
    "Pasta & Italian Live Counter",
    "Ice Cream & Paan Counter",
  ],
};

const categoryNames = Object.keys(menuCategories);

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState(categoryNames[0]);
  const [selectedDishes, setSelectedDishes] = useState<string[]>([]);

  const toggleDish = (dish: string) => {
    setSelectedDishes((prev) =>
      prev.includes(dish) ? prev.filter((d) => d !== dish) : [...prev, dish]
    );
  };

  const whatsappShortlistUrl = () => {
    const list = selectedDishes.map((d, i) => `${i + 1}. ${d}`).join("\n");
    const msg = `Hello Shri Shivshambhu Caterers! I have shortlisted these dishes from your menu for my event in Pune:\n\n${list}\n\nPlease share a per-plate quote and availability.`;
    return `https://wa.me/918788537603?text=${encodeURIComponent(msg)}`;
  };

  return (
    <main className="min-h-screen bg-cream pt-28 pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-dark">
            100% Pure Vegetarian Menu
          </p>
          <h1 className="mt-3 font-heading text-4xl font-bold text-maroon-dark sm:text-5xl">
            Delicious Food for Every Occasion
          </h1>
          <p className="mt-4 text-base text-ink/75 sm:text-lg">
            Choose a ready-made Thali package starting at <strong>₹190/plate</strong>,
            or shortlist your favorite dishes below to request a custom menu quote.
          </p>
        </div>

        {/* Ready Thali Packages */}
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {thaliPackages.map((pkg) => (
            <div
              key={pkg.name}
              className={`rounded-2xl bg-white p-8 shadow-md transition hover:shadow-xl ${
                pkg.popular
                  ? "border-2 border-gold ring-2 ring-gold/20"
                  : "border border-gold/25"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
                      pkg.popular
                        ? "bg-gold text-maroon-dark"
                        : "bg-cream-dark text-maroon"
                    }`}
                  >
                    {pkg.popular ? "Most Popular" : "Value Package"}
                  </span>
                  <h2 className="mt-3 font-heading text-3xl font-bold text-maroon-dark">
                    {pkg.name}{" "}
                    <span className="text-base font-medium text-ink/55">
                      ({pkg.hindi})
                    </span>
                  </h2>
                </div>

                <div className="text-right">
                  <p className="font-heading text-4xl font-bold text-maroon">
                    {pkg.price}
                  </p>
                  <p className="text-xs text-ink/60">per plate</p>
                </div>
              </div>

              <p className="mt-3 text-sm text-ink/75">{pkg.desc}</p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {pkg.items.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 rounded-xl bg-cream/80 px-3.5 py-2.5 text-sm text-ink/85"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/918788537603?text=${encodeURIComponent(
                    `Hello Shri Shivshambhu Caterers! I am interested in the ${pkg.name} (${pkg.price}/plate). Please share details.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-maroon px-5 py-3 text-sm font-semibold text-cream transition hover:bg-maroon-dark"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Book on WhatsApp</span>
                </a>

                <Link
                  href="/quote"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-maroon/30 bg-white px-5 py-3 text-sm font-semibold text-maroon transition hover:bg-cream"
                >
                  <span>Customize Quote</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Custom Menu Shortlist Builder */}
        <section className="mt-20 rounded-3xl border border-gold/30 bg-white p-6 shadow-md sm:p-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-gold-dark">
                Build Your Own Menu
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-maroon-dark">
                Interactive Dish Shortlist
              </h2>
              <p className="mt-2 text-sm text-ink/75">
                Tap any dishes below to add them to your shortlist, then send your
                custom list directly on WhatsApp.
              </p>
            </div>

            {selectedDishes.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedDishes([])}
                className="inline-flex items-center gap-1.5 self-start text-xs font-semibold text-red-600 hover:underline sm:self-auto"
              >
                <X className="h-3.5 w-3.5" />
                Clear all ({selectedDishes.length})
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="mt-7 flex flex-wrap gap-2.5 border-b border-cream-dark pb-5">
            {categoryNames.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  activeCategory === cat
                    ? "bg-maroon text-cream shadow-sm"
                    : "bg-cream text-maroon-dark hover:bg-gold/20"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Dish Grid */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {menuCategories[activeCategory].map((dish) => {
              const selected = selectedDishes.includes(dish);
              return (
                <button
                  key={dish}
                  type="button"
                  onClick={() => toggleDish(dish)}
                  className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-left text-sm font-medium transition ${
                    selected
                      ? "border-maroon bg-maroon/5 text-maroon-dark shadow-sm"
                      : "border-gold/20 bg-cream/40 text-ink/85 hover:border-gold hover:bg-cream"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <UtensilsCrossed className="h-4 w-4 shrink-0 text-gold-dark" />
                    <span>{dish}</span>
                  </span>
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                      selected
                        ? "border-maroon bg-maroon text-white"
                        : "border-gray-300 bg-white"
                    }`}
                  >
                    {selected && <Check className="h-3.5 w-3.5" />}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Bottom CTA */}
        <div className="mt-16 rounded-3xl bg-maroon px-8 py-14 text-center text-cream shadow-xl">
          <h2 className="font-heading text-3xl font-bold sm:text-4xl">
            Need a Custom Wedding or Corporate Menu?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-cream/85 sm:text-base">
            We customize menus for 50 to 500+ guests across Pune — pure veg,
            hygienic cooking, and transparent per-plate pricing.
          </p>
          <Link
            href="/quote"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gold px-7 py-3.5 text-sm font-semibold text-maroon-dark shadow-lg transition hover:bg-gold-light sm:text-base"
          >
            <span>Request a Free Quote</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Floating Shortlist Bar */}
      {selectedDishes.length > 0 && (
        <div className="fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-3xl rounded-2xl border border-gold/40 bg-maroon-dark p-4 text-cream shadow-2xl sm:flex sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-gold-light">
              {selectedDishes.length} Dish{selectedDishes.length > 1 ? "es" : ""} Shortlisted
            </p>
            <p className="max-w-md truncate text-xs text-cream/75">
              {selectedDishes.join(", ")}
            </p>
          </div>

          <div className="mt-3 flex items-center gap-2.5 sm:mt-0">
            <a
              href={whatsappShortlistUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-500 sm:text-sm"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Send on WhatsApp</span>
            </a>

            <Link
              href="/quote"
              className="rounded-xl bg-gold px-4 py-2.5 text-xs font-semibold text-maroon-dark transition hover:bg-gold-light sm:text-sm"
            >
              Get Quote
            </Link>
          </div>
        </div>
      )}
    </main>
  );
}
