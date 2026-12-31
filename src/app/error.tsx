"use client";

import Link from "next/link";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-[75vh] flex-col items-center justify-center bg-cream px-6 pt-28 pb-16 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-dark">
        Something Went Wrong
      </p>
      <h1 className="mt-3 font-heading text-3xl font-bold text-maroon-dark sm:text-5xl">
        We Hit an Unexpected Error
      </h1>
      <p className="mt-4 max-w-md text-sm text-ink/75 sm:text-base">
        Please try again or contact Shri Shivshambhu Caterers directly on
        87885 37603.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <button
          onClick={reset}
          className="rounded-xl bg-maroon px-6 py-3 text-sm font-semibold text-cream transition hover:bg-maroon-dark"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="rounded-xl border border-maroon/30 bg-white px-6 py-3 text-sm font-semibold text-maroon transition hover:bg-cream-dark"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
