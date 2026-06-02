import { Mail, Globe } from "lucide-react";
import { toast } from "sonner";
import lwlLogo from "@/assets/LwL_blvk.png";

interface FooterProps {
  onDownloadClick: () => void;
}

const Footer = ({ onDownloadClick }: FooterProps) => {

  return (
    <footer id="contact" className="bg-primary text-primary-foreground">
      <div className="max-w-5xl mx-auto px-6 pt-12 md:pt-16 pb-16 md:pb-24">
        <div className="flex items-center justify-center gap-6 mb-10">
          <img
            src="/assets/jesuscollege-premed/jesus-college-long-if.png"
            alt="Jesus College Cambridge"
            className="h-12 md:h-14 w-auto object-contain brightness-0 invert"
          />
          <div className="h-10 md:h-12 w-px bg-primary-foreground/20" aria-hidden="true" />
          <img
            src={lwlLogo}
            alt="Learn with Leaders"
            className="h-10 md:h-12 w-auto object-contain brightness-0 invert"
          />
        </div>

        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-5xl text-primary-foreground mb-4">
            Ready to Begin Your Pre-Med Journey?
          </h2>
          <p className="font-sans text-base md:text-lg text-primary-foreground/75 leading-relaxed max-w-2xl mx-auto">
            Limited cohort places available. Request the programme curriculum and details now to secure your pre-med scholar seat.
          </p>
        </div>

        <div className="flex flex-col items-center gap-10">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <a
              href="#hero-form"
              onClick={(e) => { e.preventDefault(); onDownloadClick(); }}
              className="inline-flex items-center gap-3 bg-white text-primary font-sans font-semibold text-base sm:text-lg px-10 py-4 rounded-full hover:bg-white/90 hover:scale-105 transition-all duration-300 shadow-[0_4px_20px_rgba(255,255,255,0.15)]"
            >
              Download Brochure
              <span className="text-xl">→</span>
            </a>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10">
            <a
              href="mailto:team@learnwithleaders.com"
              className="flex items-center gap-2.5 font-sans text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
            >
              <Mail className="w-4 h-4" />
              team@learnwithleaders.com
            </a>
            <a
              href="https://www.learnwithleaders.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 font-sans text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
            >
              <Globe className="w-4 h-4" />
              www.learnwithleaders.com
            </a>
          </div>
        </div>

        <div className="border-t border-primary-foreground/15 mt-14 pt-6 text-center">
          <p className="text-primary-foreground/45 text-xs font-sans">
            © 2026 Learn with Leaders · Pre-Med Young Scholars programme at Jesus College, Cambridge. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
