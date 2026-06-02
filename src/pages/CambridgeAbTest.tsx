import { lazy, Suspense, useEffect, useState } from "react";
import Navbar from "@/components/cambridge-abtest/Navbar";
import HeroSection from "@/components/cambridge-abtest/HeroSection";
import FloatingChat from "@/components/cambridge-abtest/FloatingChat";
import BrochureModal from "@/components/common/BrochureModal";
import { usePageTracking } from "@/hooks/use-page-tracking";

const aboutImport = () => import("@/components/cambridge-abtest/AboutSection");
const programmeImport = () => import("@/components/cambridge-abtest/ProgrammeOverview");
const programDetailsImport = () => import("@/components/cambridge-abtest/ProgramDetails");
const accommodationImport = () => import("@/components/cambridge-abtest/AccommodationSection");
const mentorsImport = () => import("@/components/cambridge-abtest/MentorsSection");
const activitiesImport = () => import("@/components/cambridge-abtest/ActivitiesSection");
const galleryImport = () => import("@/components/cambridge-abtest/GallerySection");
const testimonialsImport = () => import("@/components/cambridge-abtest/TestimonialsSection");
const footerImport = () => import("@/components/cambridge-abtest/Footer");

const AboutSection = lazy(aboutImport);
const ProgrammeOverview = lazy(programmeImport);
const ProgramDetails = lazy(programDetailsImport);
const AccommodationSection = lazy(accommodationImport);
const MentorsSection = lazy(mentorsImport);
const ActivitiesSection = lazy(activitiesImport);
const GallerySection = lazy(galleryImport);
const TestimonialsSection = lazy(testimonialsImport);
const Footer = lazy(footerImport);

const SectionFallback = ({ minHeight = 400, bgClass = "" }: { minHeight?: number; bgClass?: string }) => (
  <div style={{ minHeight }} className={bgClass} aria-hidden="true" />
);

const LazySection = ({
  children,
  minHeight = 400,
  bgClass = "",
}: {
  children: React.ReactNode;
  minHeight?: number;
  bgClass?: string;
}) => {
  return <Suspense fallback={<SectionFallback minHeight={minHeight} bgClass={bgClass} />}>{children}</Suspense>;
};

const CambridgeAbTest = () => {
  usePageTracking();
  const [isBrochureOpen, setIsBrochureOpen] = useState(false);

  useEffect(() => {
    const prefetch = () => {
      aboutImport();
      programmeImport();
      programDetailsImport();
      accommodationImport();
      mentorsImport();
      activitiesImport();
      galleryImport();
      testimonialsImport();
      footerImport();
    };
    const w = window as unknown as { requestIdleCallback?: (cb: () => void) => number };
    if (typeof w.requestIdleCallback === "function") {
      w.requestIdleCallback(prefetch);
    } else {
      const t = setTimeout(prefetch, 200);
      return () => clearTimeout(t);
    }
  }, []);

  return (
    <div className="cambridge-abtest-theme min-h-screen bg-background">
      <Navbar onDownloadClick={() => setIsBrochureOpen(true)} />
      <HeroSection />

      <LazySection minHeight={600} bgClass="bg-ivory">
        <AboutSection />
      </LazySection>
      <LazySection minHeight={700}>
        <ProgrammeOverview />
      </LazySection>
      <LazySection minHeight={900} bgClass="bg-secondary">
        <ProgramDetails />
      </LazySection>
      <LazySection minHeight={1100}>
        <AccommodationSection />
      </LazySection>
      <LazySection minHeight={800} bgClass="bg-ivory">
        <MentorsSection />
      </LazySection>
      <LazySection minHeight={700} bgClass="bg-primary">
        <ActivitiesSection />
      </LazySection>
      <LazySection minHeight={900} bgClass="bg-ivory">
        <GallerySection />
      </LazySection>
      <LazySection minHeight={700} bgClass="bg-ivory">
        <TestimonialsSection />
      </LazySection>
      <LazySection minHeight={350} bgClass="bg-primary">
        <Footer onDownloadClick={() => setIsBrochureOpen(true)} />
      </LazySection>
      <FloatingChat />

      <BrochureModal
        open={isBrochureOpen}
        onOpenChange={setIsBrochureOpen}
        pdfUrl="/IGNITE_Young_Minds_Programme_Brochure.pdf"
        pdfName="IGNITE Young Minds Programme - Brochure.pdf"
        themeClass="cambridge-abtest-theme"
        title="Get the IGNITE Cambridge Brochure"
        description="Curriculum details, session dates, academic tracks & fee details — sent instantly."
        datalayerEvent="cambridge_brochure_modal_submit"
        variantName="cambridge-brochure-modal-v1"
        accentColorClass="bg-secondary hover:bg-secondary/90 text-secondary-foreground"
      />
    </div>
  );
};

export default CambridgeAbTest;