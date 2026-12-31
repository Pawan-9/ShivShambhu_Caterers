import Hero from "@/components/home/Hero";
import PackagesSection from "@/components/home/PackagesSection";
import ServicesGrid from "@/components/home/ServicesGrid";
import FeaturedMenu from "@/components/home/FeaturedMenu";
import AboutPreview from "@/components/home/AboutPreview";
import ServiceAreasAndProcess from "@/components/home/ServiceAreasAndProcess";
import GalleryPreview from "@/components/home/GalleryPreview";
import CtaSection from "@/components/home/CtaSection";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <PackagesSection />
      <ServicesGrid />
      <FeaturedMenu />
      <AboutPreview />
      <ServiceAreasAndProcess />
      <GalleryPreview />
      <CtaSection />
    </main>
  );
}
