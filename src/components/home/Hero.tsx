import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle, ShieldCheck, Users, MapPin, Sparkles } from "lucide-react";

const trustHighlights = [
  { icon: Sparkles, value: "20+ Years", label: "Legacy in Pune" },
  { icon: ShieldCheck, value: "100% Pure Veg", label: "Hygienic Kitchen" },
  { icon: Users, value: "50 – 500+", label: "Guests Capacity" },
  { icon: MapPin, value: "All Pune", label: "Hadapsar, Baner & More" },
];

export default function Hero() {
  const whatsappUrl =
    "https://wa.me/918788537603?text=" +
    encodeURIComponent(
      "Hello Shri Shivshambhu Caterers, I would like a catering quote for my upcoming event in Pune."
    );

  return (
    <section className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-maroon text-white">
      {/* Optimized Full-Bleed Background */}
      <Image
        src="/images/hero-bg.jpg"
        alt="Shri Shivshambhu Caterers pure veg wedding buffet setup in Pune"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Lighter Warm Editorial Overlay so food photo stays vibrant */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-maroon-dark/70" />

      {/* Main Hero Copy */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center px-6 pb-12 pt-32 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-gold-light/60 bg-maroon-dark/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-gold-light backdrop-blur-sm">
          <span>100% Pure Veg</span>
          <span className="text-gold">&bull;</span>
          <span>Est. 2006</span>
          <span className="text-gold">&bull;</span>
          <span>Pune</span>
        </div>

        <h1 className="mt-6 max-w-4xl font-heading text-4xl font-bold leading-[1.12] tracking-tight text-white drop-shadow sm:text-6xl lg:text-7xl">
          Royal Taste. <span className="text-gold-light">Flawless Hospitality.</span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/95 drop-shadow-sm sm:text-lg md:text-xl">
          <strong>Shri Shivshambhu Caterers</strong> brings 20+ years of trusted pure-veg
          catering for weddings, haldi, katha, society functions, and corporate events
          across Pune — starting at <strong>₹190/plate</strong>.
        </p>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/quote"
            className="inline-flex items-center gap-2 rounded-lg bg-gold px-7 py-3.5 text-sm font-semibold text-maroon-dark shadow-xl transition hover:bg-gold-light sm:text-base"
          >
            <span>Get Free Custom Quote</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href="/menu"
            className="inline-flex items-center gap-2 rounded-lg border border-white/75 bg-white/15 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white hover:text-maroon-dark sm:text-base"
          >
            Explore Full Menu
          </Link>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-emerald-500 sm:text-base"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp Now</span>
          </a>
        </div>
      </div>

      {/* Bright Warm Ivory Trust Bar */}
      <div className="relative z-10 border-t border-gold/30 bg-white/95 text-maroon-dark shadow-lg backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-5 md:grid-cols-4">
          {trustHighlights.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-maroon/10 text-maroon">
                <Icon className="h-5 w-5" />
              </div>
              <div className="text-left">
                <p className="font-heading text-lg font-bold text-maroon-dark sm:text-xl">
                  {value}
                </p>
                <p className="text-xs text-ink/70">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
