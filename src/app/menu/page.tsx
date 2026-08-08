// MENU PAGE — MVP: start with 2-3 categories, expand later
import { CheckCircle } from "lucide-react";

const package190 = [
  "Puri",
  "Jeera Rice",
  "Dal Tadka",
  "Masala Vanga (Baingan)",
  "Matar Paneer",
  "Gulab Jamun / Sweet",
  "Fresh Salad",
  "Papad",
  "Drinking Water Included",
];

const cuisines = [
  "🥘 Maharashtrian",
  "🍛 Punjabi",
  "🥞 South Indian",
  "🍜 Chinese",
  "🔥 Live Counters",
  "🍨 Desserts",
  "🥤 Beverages",
];

const packages = [
  {
    title: "Wedding Catering",
    items: [
      "Premium Buffet",
      "Live Counters",
      "Professional Staff",
      "Complete Event Support",
      "Welcome Drinks",
      "Dessert Counter",
    ],
  },
  {
    title: "Reception Catering",
    items: [
      "Elegant Presentation",
      "Premium Buffet",
      "Guest Service",
      "Customized Menu",
      "Live Sweet Counter",
      "Welcome Drinks",
    ],
  },
  {
    title: "Birthday Parties",
    items: [
      "Kids Menu",
      "Snacks & Starters",
      "Cake Counter",
      "Custom Packages",
      "Mocktails",
      "Desserts",
    ],
  },
  {
    title: "Corporate Events",
    items: [
      "Tea & Snacks",
      "Lunch Buffet",
      "Conference Catering",
      "Timely Service",
      "Packed Meals",
      "Beverages",
    ],
  },
  {
    title: "Housewarming",
    items: [
      "Traditional Meals",
      "Puja Catering",
      "Family Functions",
      "Affordable Packages",
      "Sweet Dish",
      "Drinking Water",
    ],
  },
  {
    title: "Live Counters",
    items: [
      "Chaat Counter",
      "Dosa Live",
      "Chinese Live",
      "Pasta Counter",
      "BBQ",
      "Ice Cream",
    ],
  },
];

const stats = [
  { number: "20+", label: "Years Experience" },
  { number: "500+", label: "Events Catered" },
  { number: "10K+", label: "Happy Guests" },
  { number: "100%", label: "Quality Service" },
];

export default function MenuPage() {
  return (
    <main className="bg-[#F8F4EE] py-20">
      <div className="mx-auto max-w-7xl px-6">

        {/* Hero */}

        <div className="text-center">
          <p className="text-gold font-semibold uppercase tracking-[0.3em]">
            Our Menu
          </p>

          <h1 className="mt-3 text-5xl font-bold text-maroon">
            Delicious Food For Every Occasion
          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-lg text-gray-600">
            Fresh ingredients, authentic taste and professional catering
            services for weddings, receptions, birthdays, corporate events
            and family celebrations.
          </p>
        </div>

        {/* Popular Package */}

        <div className="mt-16 rounded-3xl bg-white p-10 shadow-xl border border-gold/20">

          <div className="flex flex-col gap-10 lg:flex-row lg:justify-between lg:items-center">

            <div className="lg:max-w-sm">

              <span className="rounded-full bg-gold px-4 py-2 text-sm font-semibold text-maroon">
                ⭐ Most Popular Package
              </span>

              <h2 className="mt-5 text-4xl font-bold text-maroon">
                Veg Package
              </h2>

              <p className="mt-3 text-4xl font-extrabold text-gold">
                ₹190 / Plate
              </p>

              <p className="mt-3 text-gray-600">
                Perfect for weddings, family functions and corporate events.
              </p>

              <p className="mt-5 text-sm text-gray-500">
                *Menus can be customized according to your event, guest count
                and budget.
              </p>

            </div>

            <div className="grid gap-4 md:grid-cols-2">

              {package190.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-lg bg-cream px-4 py-3"
                >
                  <CheckCircle className="text-green-600" size={20} />
                  <span>{item}</span>
                </div>
              ))}

            </div>

          </div>

        </div>

        {/* Cuisine */}

        <div className="mt-20">

          <h2 className="text-center text-3xl font-bold text-maroon">
            Available Cuisines
          </h2>

          <div className="mt-10 flex flex-wrap justify-center gap-4">

            {cuisines.map((item) => (
              <span
                key={item}
                className="rounded-full border border-maroon bg-white px-6 py-3 font-semibold text-maroon shadow-sm transition hover:bg-maroon hover:text-cream"
              >
                {item}
              </span>
            ))}

          </div>

        </div>

        {/* Packages */}

        <div className="mt-20">

          <h2 className="text-center text-3xl font-bold text-maroon">
            Catering Packages
          </h2>

          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {packages.map((pkg) => (

              <div
                key={pkg.title}
                className="rounded-2xl border border-gray-200 bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-gold hover:shadow-2xl"
              >

                <h3 className="text-2xl font-bold text-maroon">
                  {pkg.title}
                </h3>

                <ul className="mt-6 space-y-3">

                  {pkg.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2"
                    >
                      <CheckCircle
                        className="text-green-600"
                        size={18}
                      />
                      {item}
                    </li>
                  ))}

                </ul>

              </div>

            ))}

          </div>

        </div>

        {/* Stats */}

        <div className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-4">

          {stats.map((stat) => (

            <div
              key={stat.label}
              className="rounded-2xl bg-white p-6 text-center shadow-lg"
            >
              <h3 className="text-4xl font-bold text-maroon">
                {stat.number}
              </h3>

              <p className="mt-2 text-gray-600">
                {stat.label}
              </p>

            </div>

          ))}

        </div>

        {/* CTA */}

        <div className="mt-20 rounded-3xl bg-maroon px-8 py-14 text-center">

          <h2 className="text-4xl font-bold text-cream">
            Ready To Plan Your Event?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-200">
            Contact Shri Shivshambhu Caterers today for customized menus,
            affordable packages and professional catering services.
          </p>

          <a
            href="/quote"
            className="mt-8 inline-block rounded-xl bg-gold px-6 py-3 text-sm sm:px-8 sm:py-4 sm:text-base font-bold text-maroon transition duration-300 hover:scale-105"
          >
            Request a Quote
          </a>

        </div>

      </div>
    </main>
  );
}