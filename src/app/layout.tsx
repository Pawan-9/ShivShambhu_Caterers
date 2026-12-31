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
    "20+ years of pure veg catering in Pune for weddings, receptions, housewarmings, and corporate events. Authentic Maharashtrian, Punjabi, Gujarati, Marwadi & South Indian cuisine.",
  openGraph: {
    title: "Shri Shivshambhu Caterers | Pune",
    description:
      "20+ years of trusted pure veg catering for weddings & events across Pune.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="bg-cream font-body text-ink antialiased">
        <LayoutShell>{children}</LayoutShell>
      </body>
    </html>
  );
}
