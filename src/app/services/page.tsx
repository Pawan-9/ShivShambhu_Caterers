// SERVICES PAGE — Wedding, Reception, Birthday, Corporate, Housewarming, Outdoor, Live Counters
import {
  UtensilsCrossed,
  PartyPopper,
  Building2,
  Home,
  CookingPot,
  HeartHandshake,
} from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: <UtensilsCrossed size={42} />,
    title: "Wedding Catering",
    desc: "Complete wedding catering with premium menus and professional service.",
    features: [
      "Veg & Non-Veg Menu",
      "Live Counters",
      "Professional Staff",
      "Complete Event Support",
    ],
  },
  {
    icon: <HeartHandshake size={42} />,
    title: "Reception Catering",
    desc: "Elegant catering for receptions with customized menus.",
    features: [
      "Premium Buffet",
      "Dessert Counter",
      "Guest Service",
      "Elegant Presentation",
    ],
  },
  {
    icon: <PartyPopper size={42} />,
    title: "Birthday Parties",
    desc: "Delicious food and fun menus for birthdays and family celebrations.",
    features: [
      "Kids Menu",
      "Snacks & Starters",
      "Cake Counter",
      "Custom Packages",
    ],
  },
  {
    icon: <Building2 size={42} />,
    title: "Corporate Events",
    desc: "Professional catering for meetings, seminars and office events.",
    features: [
      "Tea & Snacks",
      "Lunch Buffet",
      "Conference Catering",
      "Timely Service",
    ],
  },
  {
    icon: <Home size={42} />,
    title: "Housewarming",
    desc: "Traditional catering for Griha Pravesh and family functions.",
    features: [
      "Traditional Meals",
      "Puja Catering",
      "Customized Menu",
      "Affordable Packages",
    ],
  },
  {
    icon: <CookingPot size={42} />,
    title: "Live Counters",
    desc: "Freshly prepared live food stations for every celebration.",
    features: [
      "Chaat",
      "Dosa",
      "Chinese",
      "BBQ & More",
    ],
  },
];

const steps = [
  "Contact Us",
  "Choose Your Menu",
  "We Prepare Everything",
  "Enjoy Your Event",
];

export default function ServicesPage() {
  return (
    <main className="pt-24 bg-cream">

      <section className="bg-maroon py-20 text-center text-cream">
        <div className="mx-auto max-w-4xl px-6">
          <p className="uppercase tracking-[0.3em] text-gold font-semibold">
            Our Services
          </p>

          <h1 className="mt-4 text-5xl font-bold">
            Catering For Every Occasion
          </h1>

          <p className="mt-6 text-lg text-gray-200">
            From intimate family gatherings to grand weddings and corporate
            events, Shri Shivshambhu Caterers delivers delicious food,
            professional service and unforgettable hospitality.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="rounded-2xl bg-white p-8 shadow-md transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mb-6 text-maroon">
                  {service.icon}
                </div>

                <h2 className="text-2xl font-bold text-maroon">
                  {service.title}
                </h2>

                <p className="mt-3 text-gray-600">
                  {service.desc}
                </p>

                <ul className="mt-6 space-y-2 text-gray-700">
                  {service.features.map((item) => (
                    <li key={item}>✓ {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h2 className="text-4xl font-bold text-maroon">
            Why Choose Us?
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border p-6">
              <h3 className="font-bold text-xl text-maroon">
                20+ Years Experience
              </h3>
              <p className="mt-3 text-gray-600">
                Trusted catering services across Pune.
              </p>
            </div>

            <div className="rounded-xl border p-6">
              <h3 className="font-bold text-xl text-maroon">
                Fresh & Hygienic Food
              </h3>
              <p className="mt-3 text-gray-600">
                Quality ingredients with hygienic preparation.
              </p>
            </div>

            <div className="rounded-xl border p-6">
              <h3 className="font-bold text-xl text-maroon">
                Professional Team
              </h3>
              <p className="mt-3 text-gray-600">
                Friendly staff with on-time service.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h2 className="text-4xl font-bold text-maroon">
            How We Work
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {steps.map((step, index) => (
              <div
                key={step}
                className="rounded-xl bg-white p-6 shadow"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-maroon text-cream font-bold">
                  {index + 1}
                </div>

                <h3 className="font-semibold text-maroon">
                  {step}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-maroon py-20 text-center text-cream">
        <h2 className="text-4xl font-bold">
          Ready to Plan Your Event?
        </h2>

        <p className="mt-5 text-lg">
          Get a customized catering package for your celebration.
        </p>

        <Link
          href="/quote"
          className="mt-8 inline-block rounded-full bg-gold px-6 py-2.5 text-sm sm:px-8 sm:py-3 sm:text-base font-semibold text-maroon transition hover:scale-105"
        >
          Request a Quote
        </Link>
      </section>
    </main>
  );
}