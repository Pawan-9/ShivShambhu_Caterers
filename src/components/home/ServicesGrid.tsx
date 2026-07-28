import {
  UtensilsCrossed,
  Building2,
  PartyPopper,
  Soup,
} from "lucide-react";

const services = [
  {
    icon: <UtensilsCrossed size={42} />,
    title: "Wedding Catering",
    desc: "Traditional and premium wedding catering with complete event support.",
  },
  {
    icon: <Building2 size={42} />,
    title: "Corporate Events",
    desc: "Professional catering for office meetings, seminars and conferences.",
  },
  {
    icon: <PartyPopper size={42} />,
    title: "Birthday Parties",
    desc: "Delicious food and customized menus for birthday celebrations.",
  },
  {
    icon: <Soup size={42} />,
    title: "Festivals & Functions",
    desc: "Authentic Maharashtrian, Punjabi and South Indian food for every occasion.",
  },
];

export default function ServicesGrid() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-gold font-semibold uppercase tracking-[0.3em]">
            What We Offer
          </p>

          <h2 className="mt-3 text-4xl font-bold text-maroon md:text-5xl">
            Our Services
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-600">
            Premium catering services with delicious food, professional staff
            and memorable hospitality for every occasion.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-md transition-all duration-300 hover:-translate-y-3 hover:border-gold hover:shadow-2xl"
            >
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-maroon text-gold transition group-hover:bg-gold group-hover:text-maroon">
                {service.icon}
              </div>

              <h3 className="mt-6 text-2xl font-bold text-maroon">
                {service.title}
              </h3>

              <p className="mt-4 leading-7 text-gray-600">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}