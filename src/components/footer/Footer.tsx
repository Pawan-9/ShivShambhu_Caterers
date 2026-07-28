import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden text-cream"
      style={{
        backgroundImage: "url('/images/hero-bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#5b2424]/90 via-[#3f1515]/95 to-[#220909]/95" />

      <div className="relative z-10">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-3">
          {/* Company */}
          <div>
            <h2 className="text-3xl font-bold tracking-wide text-gold">
              Shri Shivshambhu Caterers
            </h2>

            <p className="mt-5 max-w-sm leading-8 text-cream/80">
              Premium catering services for weddings, receptions, birthdays,
              corporate events and every special occasion in Pune.
            </p>

            <Link
              href="/quote"
              className="mt-6 inline-block rounded-lg bg-gold px-5 py-3 font-semibold text-maroon transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              Get Free Quote
            </Link>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold text-gold">
              Quick Links
            </h3>

            <ul className="mt-5 space-y-3">
              {[
                ["Home", "/"],
                ["About", "/about"],
                ["Services", "/services"],
                ["Menu", "/menu"],
                ["Contact", "/contact"],
              ].map(([name, href]) => (
                <li key={name}>
                  <Link
                    href={href}
                    className="inline-block transition-all duration-300 hover:translate-x-1 hover:text-gold"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-semibold text-gold">
              Contact
            </h3>

            <div className="mt-5 space-y-5">
              <div className="flex items-center gap-3 transition hover:text-gold">
                <Phone size={18} className="text-gold" />
                <a href="tel:+918788537603">
                  +91 87885 37603
                </a>
              </div>

              <div className="flex items-center gap-3 transition hover:text-gold">
                <Mail size={18} className="text-gold" />
                <span>info@shivshambhu.com</span>
              </div>

              <div className="flex items-start gap-3 transition hover:text-gold">
                <MapPin size={18} className="mt-1 text-gold" />
                <span>Pune, Maharashtra</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gold/20 py-6 text-center text-sm text-cream/60">
          © {new Date().getFullYear()} Shri Shivshambhu Caterers. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}