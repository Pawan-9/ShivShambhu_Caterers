import { MapPin, ClipboardList, PhoneCall, PartyPopper } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Share Event Details",
    desc: "Pick Basic (₹190), Special (₹240), or a custom menu and share your date, venue, and guest count.",
  },
  {
    number: "02",
    icon: PhoneCall,
    title: "Confirm Menu & Quote",
    desc: "We call or WhatsApp you promptly to finalize dishes, live counters, serving staff, and exact pricing.",
  },
  {
    number: "03",
    icon: PartyPopper,
    title: "Relax & Celebrate",
    desc: "Our team arrives on schedule, handles fresh cooking & buffet setup, and keeps guests delighted.",
  },
];

const puneAreas = [
  "Hadapsar",
  "Kalepadal",
  "Magarpatta City",
  "Amanora Park Town",
  "Kharadi",
  "Kondhwa",
  "Wagholi",
  "Viman Nagar",
  "Kothrud",
  "Baner",
  "Wakad",
  "Pimpri-Chinchwad",
];

export default function ServiceAreasAndProcess() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 3-Step Process */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-dark">
            Simple &amp; Transparent
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold text-maroon-dark sm:text-5xl">
            How Booking Works
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map(({ number, icon: Icon, title, desc }) => (
            <div
              key={number}
              className="relative rounded-2xl border border-gold/25 bg-cream/60 p-7"
            >
              <span className="font-heading text-4xl font-bold text-gold/50">
                {number}
              </span>
              <div className="mt-3 flex items-center gap-2.5">
                <Icon className="h-5 w-5 text-maroon" />
                <h3 className="font-heading text-xl font-bold text-maroon-dark">
                  {title}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink/75">{desc}</p>
            </div>
          ))}
        </div>

        {/* Pune Service Areas */}
        <div className="mt-16 rounded-2xl border border-gold/40 bg-cream p-8 text-maroon-dark shadow-md sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-md">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-gold-dark">
                <MapPin className="h-4 w-4" />
                <span>Serving All Across Pune</span>
              </div>
              <h3 className="mt-2 font-heading text-2xl font-bold sm:text-3xl">
                Local Kitchen in Hadapsar, Full Pune Coverage
              </h3>
              <p className="mt-3 text-sm text-ink/75">
                Based at Sr. No. 49, Sanyog Colony, Kalepadal, Hadapsar, Pune - 28.
                We accept bookings and contract-basis orders across Pune &amp; PCMC.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 lg:max-w-xl lg:justify-end">
              {puneAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-gold/40 bg-white px-4 py-1.5 text-xs font-semibold text-maroon-dark shadow-sm"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
