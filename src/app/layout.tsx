import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "../styles/globals.css";
import LayoutShell from "@/components/LayoutShell";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shri Shivshambhu Caterers | Pure Veg Wedding & Event Catering in Pune",
  description:
    "20+ years of pure veg catering in Pune for weddings, haldi, katha, society functions, birthdays & corporate events. Basic Thali ₹190 & Special Thali ₹240 per plate.",
  openGraph: {
    title: "Shri Shivshambhu Caterers | Pure Veg Catering in Pune",
    description:
      "Basic Thali ₹190 & Special Thali ₹240 per plate. 50 to 500+ guests catering across Pune.",
    type: "website",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "FoodEstablishment",
  name: "Shri Shivshambhu Caterers",
  telephone: "+91-8788537603",
  servesCuisine: [
    "Maharashtrian",
    "Punjabi",
    "Gujarati",
    "Marwadi",
    "South Indian",
    "Chinese",
    "Vegetarian",
  ],
  priceRange: "₹190 - ₹240+",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Sr. No. 49, Sanyog Colony, Kalepadal, Hadapsar",
    addressLocality: "Pune",
    addressRegion: "MH",
    postalCode: "411028",
    addressCountry: "IN",
  },
  areaServed: "Pune",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="bg-cream font-body text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <LayoutShell>{children}</LayoutShell>
      </body>
    </html>
  );
}
