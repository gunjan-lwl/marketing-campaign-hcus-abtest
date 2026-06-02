import { Mail, Globe, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import cjbsLogo from "@/assets/cjbs_logo.png";
import lwlLogo from "@/assets/LwL_blvk.png";

const WHATSAPP_LINK =
  "https://wa.me/15558256202?text=Hi%2C%20I%27m%20interested%20in%20the%20IGNITE%20Cambridge%20Summer%20Camp.";

interface FooterProps {
  onDownloadClick: () => void;
}

const Footer = ({ onDownloadClick }: FooterProps) => {

  return (
    <footer id="contact" className="bg-background text-foreground">
      <div className="max-w-5xl mx-auto px-6 pt-4 md:pt-6 pb-20 md:pb-28">
        <div className="flex items-center justify-center gap-6 mb-10">
          <img src={cjbsLogo} alt="Cambridge Judge Business School" className="h-14 md:h-16 w-auto object-contain" />
          <div className="h-12 md:h-14 w-px bg-foreground/20" aria-hidden="true" />
          <img src={lwlLogo} alt="Learn with Leaders" className="h-14 md:h-16 w-auto object-contain" />
        </div>

        <div className="text-center mb-6">
          <h2 className="font-serif text-3xl md:text-5xl leading-tight text-primary">
            Your future starts with a single bold step.
            <br />
            <span className="italic text-[#C0432B]">Take it at Cambridge.</span>
          </h2>
        </div>

        <p className="font-sans text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto text-center mb-10">
          Join an extraordinary cohort of young minds from around the world for an unforgettable week of learning, leadership, and discovery.
        </p>

        <div className="flex items-center justify-center gap-4 mb-14">
          <a
            href="#hero-form"
            onClick={(e) => { e.preventDefault(); onDownloadClick(); }}
            className="inline-flex items-center gap-2.5 bg-[#C0432B] text-white font-sans font-semibold text-base px-8 py-4 rounded-full hover:bg-[#a83824] hover:scale-105 transition-all duration-300 shadow-[0_4px_20px_rgba(192,67,43,0.35)]"
          >
            Download Brochure
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="border-t border-foreground/10 pt-6 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
          <a
            href="mailto:team@learnwithleaders.com"
            className="flex items-center gap-2 font-sans text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            team@learnwithleaders.com
          </a>
          <a
            href="https://www.learnwithleaders.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-sans text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <Globe className="w-3.5 h-3.5" />
            www.learnwithleaders.com
          </a>
          <p className="text-muted-foreground/70 text-xs font-sans text-center">
            © 2026 Learn with Leaders · IGNITE at Cambridge Judge Business School
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;