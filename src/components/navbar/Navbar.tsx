"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const solidBg = !isHome || scrolled || open;

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        solidBg
          ? "bg-maroon-dark/95 backdrop-blur-md shadow-lg border-b border-gold/20"
          : "bg-gradient-to-b from-black/65 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo (span, not h1, for proper SEO hierarchy) */}
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="group flex flex-col leading-none"
        >
          <span className="font-heading text-xl sm:text-2xl font-bold tracking-wide text-cream transition-colors group-hover:text-gold-light">
            Shri Shivshambhu
          </span>
          <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.28em] text-gold">
            Caterers &bull; Est. 2006 &bull; Pune
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-sm font-medium tracking-wide transition-colors ${
                  active ? "text-gold-light" : "text-cream/90 hover:text-gold-light"
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-[2px] bg-gold transition-all duration-300 ${
                    active ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden items-center gap-4 lg:flex">
          <a
            href="tel:+918788537603"
            className="inline-flex items-center gap-2 text-sm font-medium text-cream/90 transition hover:text-gold-light"
          >
            <Phone className="h-4 w-4 text-gold" />
            <span>87885 37603</span>
          </a>

          <Link
            href="/quote"
            className="rounded-lg bg-gold px-5 py-2.5 text-sm font-semibold text-maroon-dark shadow-md transition hover:bg-gold-light"
          >
            Get Free Quote
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="rounded-lg p-2 text-cream transition hover:bg-white/10 lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <nav className="border-t border-gold/20 bg-maroon-dark px-6 py-6 shadow-2xl lg:hidden">
          <div className="flex flex-col gap-4">
            {links.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`text-base font-medium transition ${
                    active ? "text-gold-light" : "text-cream/90 hover:text-gold-light"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <div className="mt-3 grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
              <a
                href="tel:+918788537603"
                className="flex items-center justify-center gap-2 rounded-lg border border-gold/50 px-4 py-3 text-sm font-semibold text-cream transition hover:bg-white/10"
              >
                <Phone className="h-4 w-4 text-gold" />
                Call Now
              </a>

              <Link
                href="/quote"
                onClick={() => setOpen(false)}
                className="rounded-lg bg-gold px-4 py-3 text-center text-sm font-semibold text-maroon-dark transition hover:bg-gold-light"
              >
                Get Quote
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
