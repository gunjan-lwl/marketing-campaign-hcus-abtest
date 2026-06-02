import { lazy, Suspense, useEffect, useState } from "react";
import Navbar from "@/components/jesuscollege-premed-abtest/Navbar";
import HeroSection from "@/components/jesuscollege-premed-abtest/HeroSection";
import BrochureModal from "@/components/common/BrochureModal";
import { usePageTracking } from "@/hooks/use-page-tracking";

const aboutImport = () => import("@/components/jesuscollege-premed-abtest/AboutSection");
const programmeImport = () => import("@/components/jesuscollege-premed-abtest/ProgrammeOverview");
const programDetailsImport = () => import("@/components/jesuscollege-premed-abtest/ProgramDetails");
const outingsImport = () => import("@/components/jesuscollege-premed-abtest/OutingsSection");
const testimonialsImport = () => import("@/components/jesuscollege-premed-abtest/TestimonialsSection");
const footerImport = () => import("@/components/jesuscollege-premed-abtest/Footer");

const AboutSection = lazy(aboutImport);
const ProgrammeOverview = lazy(programmeImport);
const ProgramDetails = lazy(programDetailsImport);
const OutingsSection = lazy(outingsImport);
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

const JesusCollegePremedAbTest = () => {
  usePageTracking();
  const [isBrochureOpen, setIsBrochureOpen] = useState(false);

  const scrollToForm = () => {
    const formElement = document.getElementById("hero-form");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    const prefetch = () => {
      aboutImport();
      programmeImport();
      programDetailsImport();
      outingsImport();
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
    <div className="jesus-premed-theme min-h-screen bg-background">
      <Navbar onDownloadClick={scrollToForm} />
      <HeroSection />

      <LazySection minHeight={500} bgClass="bg-white">
        <AboutSection />
      </LazySection>

      <LazySection minHeight={700} bgClass="bg-ivory">
        <ProgrammeOverview />
      </LazySection>

      <LazySection minHeight={600} bgClass="bg-white">
        <ProgramDetails />
      </LazySection>

      <LazySection minHeight={700} bgClass="bg-primary">
        <OutingsSection />
      </LazySection>

      <LazySection minHeight={600} bgClass="bg-ivory">
        <TestimonialsSection />
      </LazySection>

      <LazySection minHeight={350} bgClass="bg-primary">
        <Footer onDownloadClick={scrollToForm} />
      </LazySection>

      <BrochureModal
        open={isBrochureOpen}
        onOpenChange={setIsBrochureOpen}
        pdfUrl="/Pre_Med_Young_Scholars_Programme_Brochure.pdf"
        pdfName="Pre-Med Young Scholars Programme - Brochure.pdf"
        themeClass="jesus-premed-theme"
        title="Get the Pre-Med Scholars Brochure"
        description="Curriculum details, session dates, academic tracks & fee details — sent instantly."
        datalayerEvent="jesus_premed_brochure_modal_submit"
        variantName="jesus-premed-brochure-modal-v1"
        accentColorClass="bg-primary hover:bg-primary/90 text-primary-foreground"
      />
    </div>
  );
};

export default JesusCollegePremedAbTest;
