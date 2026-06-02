import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { toast } from "sonner";
import cjbsLogo from "@/assets/cjbs_logo.png";
import lwlLogo from "@/assets/LwL_blvk.png";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Programme", href: "#programme" },
  { label: "Schedule", href: "#schedule" },
  { label: "Testimonials", href: "#testimonials" },
  {
    label: "Brochure",
    href: "https://www.learnwithleaders.com/camps/cambridgesummercamp/",
    external: true,
  },
];

const WHATSAPP =
  "https://wa.me/15558256202?text=Hi%2C%20I%27m%20interested%20in%20the%20IGNITE%20Cambridge%20Summer%20Camp.%20Could%20you%20share%20more%20details%3F";

interface NavbarProps {
  onDownloadClick: () => void;
}

const Navbar = ({ onDownloadClick }: NavbarProps) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-white shadow-md" : "bg-white shadow-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16 md:h-20">
        <a href="#" className="flex items-center shrink-0 gap-3 sm:gap-4">
          <img
            src={cjbsLogo}
            alt="Cambridge Judge Business School"
            className="h-8 md:h-10 w-auto object-contain"
          />
          <span className="h-8 md:h-10 w-px bg-primary/20" aria-hidden="true" />
          <img
            src={lwlLogo}
            alt="Learn with Leaders"
            className="h-6 md:h-8 w-auto object-contain"
          />
        </a>

        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="text-xs font-sans font-semibold tracking-[0.15em] text-primary hover:text-primary/70 transition-colors duration-300 uppercase whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href="#hero-form"
            onClick={(e) => { e.preventDefault(); onDownloadClick(); }}
            className="px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-all duration-300 whitespace-nowrap"
          >
            Download Brochure
          </a>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden w-10 h-10 flex items-center justify-center text-primary"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {menuOpen && (
        <div className="lg:hidden fixed inset-0 top-16 bg-white z-40 flex flex-col px-6 pt-8 pb-10 overflow-y-auto animate-fade-up">
          <nav className="flex flex-col gap-6 mb-10">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="text-base font-sans font-semibold tracking-[0.15em] text-primary hover:text-primary/70 transition-colors duration-300 uppercase"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex flex-col gap-3">
            <a
              href="#hero-form"
              onClick={(e) => {
                e.preventDefault();
                setMenuOpen(false);
                onDownloadClick();
              }}
              className="text-center px-5 py-3.5 text-sm font-semibold tracking-[0.1em] uppercase bg-primary text-primary-foreground rounded"
            >
              Download Brochure
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="text-center px-5 py-3.5 text-sm font-semibold tracking-[0.1em] uppercase border border-primary text-primary rounded"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;