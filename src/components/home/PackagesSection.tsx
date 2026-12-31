"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Crown, MessageCircle, ArrowRight, Users } from "lucide-react";

const packages = [
  {
    id: "basic",
    name: "Basic Thali",
    hindiName: "बेसिक थाली",
    price: 190,
    priceLabel: "₹190",
    unit: "/ plate",
    badge: "Value Choice",
    popular: false,
    idealFor: "Ideal for Katha, Puja, Society Functions & Intimate Gatherings",
    items: [
      "Flavorful Dal (Tadka / Fry / Varan)",
      "Seasonal Veg Sabzi",
      "Fresh Roti / Hot Puri",
      "Steamed Rice / Jeera Rice",
      "Fresh Green Salad",
      "Crispy Roasted / Fried Papad",
    ],
  },
  {
    id: "special",
    name: "Special Thali",
    hindiName: "स्पेशल थाली",
    price: 240,
    priceLabel: "₹240",
    unit: "/ plate",
    badge: "Most Popular",
    popular: true,
    idealFor: "Ideal for Haldi, Birthdays, Engagements & Family Celebrations",
    items: [
      "All Basic Thali items included",
      "Rich Paneer Special Dish",
      "Traditional Sweet / Dessert",
      "Fresh Dahi / Boondi Raita",
      "Special Gravy / Dry Veg Sabzi",
      "Hygienic Buffet Setup & Serving",
    ],
  },
  {
    id: "royal",
    name: "Royal Wedding & Custom",
    hindiName: "शादी एवं कस्टम मेन्यू",
    price: null,
    priceLabel: "Custom",
    unit: "per plate",
    badge: "Grand Events",
    popular: false,
    idealFor: "Ideal for Weddings, Receptions, 500+ Guests & Corporate Events",
    items: [
      "Multi-Cuisine: Maharashtrian, Punjabi, Gujarati, Marwadi & South Indian",
      "Welcome Drinks, Starters & Chaat / Live Counters",
      "Multiple Sweets, Farsan & Ice Cream",
      "Full Uniformed Staff & Premium Buffet Counters",
      "Contract-Basis & Large Crowd Management",
      "Menu Fully Customized to Your Budget",
    ],
  },
];

const quickGuestCounts = [50, 100, 200, 300, 500];

export default function PackagesSection() {
  const [guests, setGuests] = useState(150);

  const buildWhatsAppLink = (pkgName: string, price: number | null) => {
    const estimateText = price
      ? ` (Approx. ₹${(price * guests).toLocaleString("en-IN")} at ₹${price}/plate)`
      : "";
    const msg = `Hello Shri Shivshambhu Caterers! I am interested in the *${pkgName}* package for around *${guests} guests*${estimateText}. Please share availability and details.`;
    return `https://wa.me/918788537603?text=${encodeURIComponent(msg)}`;
  };

  return (
    <section id="packages" className="bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-dark">
            Transparent Per-Plate Pricing
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold text-maroon-dark sm:text-5xl">
            Catering Packages for Every Occasion
          </h2>
          <p className="mt-4 text-base text-ink/75 sm:text-lg">
            100% Pure Veg, freshly cooked with hygienic standards for{" "}
            <strong className="text-maroon">50 to 500+ guests</strong> across Pune.
          </p>
        </div>

        {/* Live Guest Budget Estimator */}
        <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-gold/30 bg-white p-6 shadow-md sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-maroon/10 text-maroon">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-maroon-dark">
                  Quick Event Budget Estimator
                </p>
                <p className="text-xs text-ink/65">
                  Select approximate guest count to see live estimates
                </p>
              </div>
            </div>

            <div className="flex items-baseline gap-1.5">
              <span className="font-heading text-3xl font-bold text-maroon">
                {guests}
              </span>
              <span className="text-sm font-medium text-ink/70">Guests</span>
            </div>
          </div>

          <input
            type="range"
            min={50}
            max={500}
            step={10}
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            aria-label="Select guest count"
            className="mt-5 h-2 w-full cursor-pointer appearance-none rounded-lg bg-cream-dark accent-maroon"
          />

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-2">
              {quickGuestCounts.map((count) => (
                <button
                  key={count}
                  type="button"
                  onClick={() => setGuests(count)}
                  className={`rounded-full px-3.5 py-1 text-xs font-semibold transition ${
                    guests === count
                      ? "bg-maroon text-cream"
                      : "bg-cream-dark text-maroon-dark hover:bg-gold/25"
                  }`}
                >
                  {count} Guests
                </button>
              ))}
            </div>
            <span className="text-xs text-ink/60">
              500+ guests? Custom contract rates available.
            </span>
          </div>
        </div>

        {/* Package Cards */}
        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {packages.map((pkg) => {
            const estimatedTotal = pkg.price ? pkg.price * guests : null;

            return (
              <div
                key={pkg.id}
                className={`relative flex flex-col rounded-2xl p-8 transition-all duration-300 ${
                  pkg.popular
                    ? "border-2 border-gold bg-white text-ink shadow-2xl ring-2 ring-gold/20 lg:-translate-y-2"
                    : "border border-gold/25 bg-white text-ink shadow-md hover:border-gold hover:shadow-xl"
                }`}
              >
                {/* Badge */}
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
                      pkg.popular
                        ? "bg-gold text-maroon-dark"
                        : "bg-cream-dark text-maroon"
                    }`}
                  >
                    {pkg.popular && <Crown className="h-3.5 w-3.5" />}
                    {pkg.badge}
                  </span>
                  <span
                    className={`text-xs font-medium ${
                      pkg.popular ? "text-maroon" : "text-ink/55"
                    }`}
                  >
                    {pkg.hindiName}
                  </span>
                </div>

                {/* Title & Price */}
                <h3
                  className={`mt-5 font-heading text-2xl font-bold ${
                    "text-maroon-dark"
                  }`}
                >
                  {pkg.name}
                </h3>

                <div className="mt-4 flex items-baseline gap-2">
                  <span
                    className={`font-heading text-4xl font-bold ${
                      "text-maroon"
                    }`}
                  >
                    {pkg.priceLabel}
                  </span>
                  <span
                    className={`text-sm ${
                      "text-ink/60"
                    }`}
                  >
                    {pkg.unit}
                  </span>
                </div>

                {/* Live Estimate Pill */}
                <div
                  className={`mt-4 rounded-xl px-4 py-2.5 text-sm font-medium ${
                    pkg.popular
                      ? "bg-gold/20 text-maroon-dark"
                      : "bg-cream text-maroon-dark"
                  }`}
                >
                  {estimatedTotal ? (
                    <>
                      Est. for {guests} guests:{" "}
                      <strong className="font-bold">
                        ₹{estimatedTotal.toLocaleString("en-IN")}
                      </strong>
                    </>
                  ) : (
                    <>Tailored pricing for {guests}+ guests</>
                  )}
                </div>

                <p
                  className={`mt-4 text-sm leading-relaxed ${
                    "text-ink/70"
                  }`}
                >
                  {pkg.idealFor}
                </p>

                {/* Features */}
                <ul className="mt-6 flex-1 space-y-3">
                  {pkg.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          "text-maroon"
                        }`}
                      />
                      <span
                        className={
                          "text-ink/85"
                        }
                      >
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTAs */}
                <div className="mt-8 space-y-3">
                  <a
                    href={buildWhatsAppLink(pkg.name, pkg.price)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold transition ${
                      pkg.popular
                        ? "bg-gold text-maroon-dark hover:bg-gold-light"
                        : "bg-maroon text-cream hover:bg-maroon-dark"
                    }`}
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Book on WhatsApp</span>
                  </a>

                  <Link
                    href="/quote"
                    className={`flex w-full items-center justify-center gap-1.5 rounded-xl border px-5 py-2.5 text-xs font-semibold transition ${
                      pkg.popular
                        ? "border-maroon/30 text-maroon hover:bg-cream"
                        : "border-maroon/25 text-maroon hover:bg-cream"
                    }`}
                  >
                    <span>Customize Menu &amp; Get Quote</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
