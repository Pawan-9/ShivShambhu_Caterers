import Link from "next/link";
import { Phone, MapPin, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-gold/25 bg-[#26090F] text-cream/85">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {/* Brand */}
        <div>
          <p className="font-heading text-2xl font-bold text-cream">
            Shri Shivshambhu
          </p>
          <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.26em] text-gold">
            Caterers &bull; Est. 2006 &bull; Pune
          </p>
          <p className="mt-4 text-sm leading-relaxed text-cream/70">
            100% Pure Vegetarian catering for weddings, haldi, katha, society
            functions, birthdays, and corporate events across Pune.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-heading text-base font-bold text-gold-light">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              { href: "/", label: "Home" },
              { href: "/about", label: "About Us" },
              { href: "/services", label: "Services" },
              { href: "/menu", label: "Full Menu" },
              { href: "/gallery", label: "Event Gallery" },
              { href: "/quote", label: "Get Free Quote" },
            ].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-cream/75 transition hover:text-gold-light"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Popular Packages */}
        <div>
          <h3 className="font-heading text-base font-bold text-gold-light">
            Packages
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-cream/75">
            <li>Basic Thali — ₹190 / Plate</li>
            <li>Special Thali — ₹240 / Plate</li>
            <li>Royal Wedding &amp; Custom Menu</li>
            <li>50 to 500+ Guests Orders</li>
            <li>Contract-Basis Orders Accepted</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-heading text-base font-bold text-gold-light">
            Contact Us
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-cream/80">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>
                Sr. No. 49, Sanyog Colony, Kalepadal, Hadapsar, Pune - 28
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-gold" />
              <div className="flex flex-col">
                <a href="tel:+918788537603" className="hover:text-gold-light">
                  +91 87885 37603
                </a>
                <a href="tel:+919798618860" className="hover:text-gold-light">
                  +91 97986 18860
                </a>
              </div>
            </li>
            <li className="pt-1">
              <a
                href="https://wa.me/918788537603"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-600/90 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-500"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Chat on WhatsApp</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs text-cream/55">
        &copy; {new Date().getFullYear()} Shri Shivshambhu Caterers, Pune. All
        rights reserved.
      </div>
    </footer>
  );
}
