import { lazy, Suspense, useEffect, useState } from "react";
import Navbar from "@/components/hcus-abtest/Navbar";
import HeroSection from "@/components/hcus-abtest/HeroSection";
import FloatingChat from "@/components/hcus-abtest/FloatingChat";
import BrochureModal from "@/components/common/BrochureModal";
import { usePageTracking } from "@/hooks/use-page-tracking";

const aboutImport = () => import("@/components/hcus-abtest/AboutSection");
const outingsImport = () => import("@/components/hcus-abtest/OutingsSection");
const pastProfessorsImport = () => import("@/components/hcus-abtest/PastProfessorsSection");
const programMentorsImport = () => import("@/components/hcus-abtest/ProgramMentorsSection");
const testimonialsImport = () => import("@/components/hcus-abtest/TestimonialsSection");
const programDetailsImport = () => import("@/components/hcus-abtest/ProgramDetails");
const applicationProcessImport = () => import("@/components/hcus-abtest/ApplicationProcess");
const footerImport = () => import("@/components/hcus-abtest/Footer");

const AboutSection = lazy(aboutImport);
const OutingsSection = lazy(outingsImport);
const PastProfessorsSection = lazy(pastProfessorsImport);
const ProgramMentorsSection = lazy(programMentorsImport);
const TestimonialsSection = lazy(testimonialsImport);
const ProgramDetails = lazy(programDetailsImport);
const ApplicationProcess = lazy(applicationProcessImport);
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

const HcusAbTest = () => {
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
      outingsImport();
      pastProfessorsImport();
      programMentorsImport();
      testimonialsImport();
      programDetailsImport();
      applicationProcessImport();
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
    <div className="hcus-abtest-theme min-h-screen bg-background">
      <Navbar onDownloadClick={scrollToForm} />
      <HeroSection />

      <LazySection minHeight={500}>
        <AboutSection />
      </LazySection>
      <LazySection minHeight={700}>
        <OutingsSection />
      </LazySection>
      <LazySection minHeight={900}>
        <ProgramDetails />
      </LazySection>
      <LazySection minHeight={700} bgClass="bg-parchment-dark">
        <PastProfessorsSection />
      </LazySection>
      <LazySection minHeight={700} bgClass="bg-primary">
        <ProgramMentorsSection />
      </LazySection>
      <LazySection minHeight={700} bgClass="bg-ivory">
        <TestimonialsSection />
      </LazySection>
      <LazySection minHeight={500} bgClass="bg-ivory">
        <ApplicationProcess />
      </LazySection>
      <LazySection minHeight={350} bgClass="bg-primary">
        <Footer onDownloadClick={scrollToForm} />
      </LazySection>
      <FloatingChat />

      <BrochureModal
        open={isBrochureOpen}
        onOpenChange={setIsBrochureOpen}
        pdfUrl="/HCUS_Day_Camp_2026.pdf"
        pdfName="HCUS Day Camp 2026.pdf"
        themeClass="hcus-abtest-theme"
        title="Get the HCUS Day Camp Brochure"
        description="Curriculum details, session dates, academic tracks & fee details — sent instantly."
        datalayerEvent="hcus_brochure_modal_submit"
        variantName="hcus-brochure-modal-v1"
        accentColorClass="bg-primary hover:bg-primary/90 text-primary-foreground"
      />
    </div>
  );
};

export default HcusAbTest;