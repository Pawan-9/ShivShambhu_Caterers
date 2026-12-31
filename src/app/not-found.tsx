import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[75vh] flex-col items-center justify-center bg-cream px-6 pt-28 pb-16 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-dark">
        404 &bull; Page Not Found
      </p>
      <h1 className="mt-3 font-heading text-4xl font-bold text-maroon-dark sm:text-5xl">
        Page Could Not Be Found
      </h1>
      <p className="mt-4 max-w-md text-sm text-ink/75 sm:text-base">
        The page you are looking for does not exist or may have been moved.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="rounded-xl bg-maroon px-6 py-3 text-sm font-semibold text-cream transition hover:bg-maroon-dark"
        >
          Back to Home
        </Link>
        <Link
          href="/quote"
          className="rounded-xl border border-maroon/30 bg-white px-6 py-3 text-sm font-semibold text-maroon transition hover:bg-cream-dark"
        >
          Get Free Quote
        </Link>
      </div>
    </main>
  );
}
