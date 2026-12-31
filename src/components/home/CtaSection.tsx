import Link from "next/link";
import { Phone, MessageCircle, ArrowRight } from "lucide-react";

export default function CtaSection() {
  const whatsappUrl =
    "https://wa.me/918788537603?text=" +
    encodeURIComponent(
      "Hello Shri Shivshambhu Caterers, I would like to check availability and get a catering quote."
    );

  return (
    <section className="relative overflow-hidden bg-maroon py-20 text-center text-cream sm:py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(197,155,95,0.22),transparent_60%)]" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-light">
          Book Your Event Date
        </p>

        <h2 className="mt-4 font-heading text-3xl font-bold leading-tight sm:text-5xl">
          Planning a Wedding, Puja or Function in Pune?
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-cream/80 sm:text-lg">
          Get a transparent per-plate quote for 50 to 500+ guests. Pure veg
          taste, hygienic cooking, and on-time service — guaranteed in every
          event we serve.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/quote"
            className="inline-flex items-center gap-2 rounded-xl bg-gold px-7 py-3.5 text-sm font-semibold text-maroon-dark shadow-lg transition hover:bg-gold-light sm:text-base"
          >
            <span>Get Free Quote</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-emerald-500 sm:text-base"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp Us</span>
          </a>

          <a
            href="tel:+918788537603"
            className="inline-flex items-center gap-2 rounded-xl border border-cream/35 bg-white/10 px-6 py-3.5 text-sm font-semibold text-cream transition hover:bg-white/20 sm:text-base"
          >
            <Phone className="h-4 w-4 text-gold-light" />
            <span>87885 37603</span>
          </a>
        </div>
      </div>
    </section>
  );
}
