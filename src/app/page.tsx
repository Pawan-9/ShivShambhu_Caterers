import Hero from "@/components/home/Hero";
import AboutPreview from "@/components/home/AboutPreview";
import ServicesGrid from "@/components/home/ServicesGrid";
import FeaturedMenu from "@/components/home/FeaturedMenu";
import GalleryPreview from "@/components/home/GalleryPreview";
import CtaSection from "@/components/home/CtaSection";

export default function HomePage() {
  return (
    <main className="pt-16">
      <Hero />
      <AboutPreview />
      <ServicesGrid />
      <FeaturedMenu />
      <GalleryPreview />
      <CtaSection />
    </main>
  );
}