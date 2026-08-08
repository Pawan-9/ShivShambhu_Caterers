import Link from "next/link";

export default function CtaSection() {
  return (
    <section
      className="relative overflow-hidden bg-cover bg-center py-24 text-center text-cream"
      style={{
        backgroundImage: "url('/images/hero-bg.jpg')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Maroon Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#4A1F1F]/70 via-[#4A1F1F]/50 to-black/50" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-6">
        <h2 className="text-4xl font-bold leading-tight md:text-5xl">
          Ready to Make Your Event Memorable?
        </h2>

        <p className="mt-6 text-lg leading-8 text-cream/90 md:text-xl">
          Contact Shri Shivshambhu Caterers today for a customized catering
          package for weddings, receptions, birthdays, corporate events and
          every special occasion.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="/quote"
            className="rounded-lg bg-gold px-6 py-3 text-sm sm:px-8 sm:py-4 sm:text-base font-semibold text-maroon transition-all duration-300 hover:scale-105 hover:opacity-90"
          >
            Get Free Quote
          </Link>

          <Link
            href="/contact"
            className="rounded-lg border border-cream/70 bg-white/10 px-6 py-3 text-sm sm:px-8 sm:py-4 sm:text-base font-semibold text-cream backdrop-blur-sm transition-all duration-300 hover:bg-cream hover:text-maroon"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}