// ABOUT PAGE — business story, 20+ years journey, mission/vision
import Link from "next/link";
import { Award, Users, UtensilsCrossed, HeartHandshake } from "lucide-react";

const features = [
  "20+ Years of Experience",
  "Fresh & Hygienic Food",
  "Professional Staff",
  "Customized Menus",
  "Affordable Packages",
  "On-Time Service",
];

const stats = [
  { icon: Award, value: "20+", label: "Years Experience" },
  { icon: Users, value: "500+", label: "Events Catered" },
  { icon: UtensilsCrossed, value: "10K+", label: "Happy Guests" },
  { icon: HeartHandshake, value: "100%", label: "Customer Satisfaction" },
];

export default function AboutPage() {
  return (
    <main className="pt-24 bg-cream">
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <p className="text-gold font-semibold uppercase tracking-[0.3em]">
              About Us
            </p>

            <h1 className="mt-3 text-4xl md:text-5xl font-bold text-maroon">
              Shri Shivshambhu Caterers
            </h1>

            <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-gray-700">
              For over 20 years, Shri Shivshambhu Caterers has been serving
              weddings, receptions, birthdays, corporate events and family
              celebrations across Pune with authentic taste, hygienic food and
              professional hospitality.
            </p>

            <p className="mt-5 max-w-3xl mx-auto text-lg leading-8 text-gray-700">
              From traditional Maharashtrian cuisine to Punjabi, South Indian
              and Chinese delicacies, every menu is prepared with fresh
              ingredients and attention to quality, ensuring every event becomes
              memorable.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10 mt-16">
            <div className="rounded-2xl bg-white p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-maroon">Our Mission</h2>

              <p className="mt-4 text-gray-600 leading-7">
                To provide exceptional catering services with quality
                ingredients, professional service and unforgettable hospitality
                for every celebration.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-maroon">Our Vision</h2>

              <p className="mt-4 text-gray-600 leading-7">
                To become Pune's most trusted catering partner by consistently
                delivering delicious food and memorable experiences.
              </p>
            </div>
          </div>

          <div className="mt-20">
            <h2 className="text-center text-3xl font-bold text-maroon">
              Why Choose Us?
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
              {features.map((item) => (
                <div
                  key={item}
                  className="bg-white rounded-xl p-5 shadow-md font-medium"
                >
                  ✓ {item}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="bg-white rounded-2xl p-8 text-center shadow-lg"
                >
                  <Icon className="mx-auto text-gold" size={40} />
                  <h3 className="mt-4 text-3xl font-bold text-maroon">
                    {stat.value}
                  </h3>
                  <p className="text-gray-600 mt-2">{stat.label}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-20 rounded-3xl bg-maroon text-center text-cream p-12">
            <h2 className="text-3xl font-bold">
              Planning Your Next Event?
            </h2>

            <p className="mt-4 text-lg">
              Let us make your celebration memorable with delicious food and
              professional catering services.
            </p>

            <Link
              href="/quote"
              className="inline-block mt-8 rounded-full bg-gold px-6 py-2.5 text-sm sm:px-8 sm:py-3 sm:text-base font-semibold text-maroon hover:opacity-90"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}