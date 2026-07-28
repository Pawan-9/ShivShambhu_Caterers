"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X,  } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/menu", label: "Menu" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-[#4A1F1F]/90 backdrop-blur-md shadow-lg"
          : "bg-black/30 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link href="/" className="group">
          <h1 className="text-2xl font-extrabold tracking-wide text-cream transition-colors duration-300 group-hover:text-gold">
            Shri Shivshambhu Caterers
            <span className="text-gold transition-all duration-300 group-hover:opacity-80">
              .
            </span>
          </h1>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative text-cream transition-colors duration-300 hover:text-gold after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </Link>
          ))}

          
        </nav>

        {/* Mobile Button */}
        <button
          className="text-cream md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <nav className="border-t border-white/10 bg-[#4A1F1F]/95 px-6 py-6 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-5">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-lg text-cream transition hover:text-gold"
              >
                {link.label}
              </Link>
            ))}

            <a
              href="tel:+918788537603"
              className="mt-2 rounded-full bg-gold px-5 py-3 text-center font-semibold text-maroon transition hover:opacity-90"
            >
              Call Now
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}