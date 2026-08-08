import Link from "next/link";

export default function Hero() {
  return (
    <section
      className="relative min-h-screen bg-cover bg-center bg-no-repeat text-cream"
      style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
    >
      {/* Premium Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/60 to-[#4A1F1F]/60" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[85vh] max-w-7xl flex-col items-center justify-center px-6 pt-20 text-center">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-gold">
          Premium Catering Services in Pune
        </p>

        <h1 className="max-w-4xl text-5xl font-bold leading-tight md:text-7xl">
          Shri Shivshambhu Caterers
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-cream/90 md:text-xl">
          20+ years of trusted catering for weddings, receptions,
          corporate events, birthdays and all special occasions.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="/quote"
            className="rounded-xl bg-gold px-6 py-3 text-sm sm:px-8 sm:py-4 sm:text-base font-semibold text-maroon shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl"
          >
            Get Free Quote
          </Link>

          <Link
            href="/menu"
            className="rounded-xl border border-cream/70 bg-white/10 px-6 py-3 text-sm sm:px-8 sm:py-4 sm:text-base font-semibold text-cream backdrop-blur-sm transition-all duration-300 hover:bg-cream hover:text-maroon"
          >
            View Menu
          </Link>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 animate-bounce text-cream/80">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-7 w-7"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}