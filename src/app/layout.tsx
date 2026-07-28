import type { Metadata } from "next";
import "../styles/globals.css";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import FloatingButtons from "@/components/FloatingButtons";

export const metadata: Metadata = {
  title: "Shri Shivshambhu Caterers | Premium Catering Services in Pune",
  description:
    "20+ years of trusted catering for weddings, receptions, and corporate events across Pune. Maharashtrian, Punjabi, South Indian & more.",
  openGraph: {
    title: "Shri Shivshambhu Caterers",
    description: "Premium catering services in Pune for weddings & events.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-cream font-body text-maroon">
        <Navbar />
        {children}
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  );
}
