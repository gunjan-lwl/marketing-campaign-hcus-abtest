import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import simonStockleyImg from "@/assets/cambridge-abtest/mentors/simon-stockley.webp";
import michaelGrangeImg from "@/assets/cambridge-abtest/mentors/michael-grange.webp";
import hamidHashemiImg from "@/assets/cambridge-abtest/mentors/hamid-hashemi.webp";
import daniilShcherbakovImg from "@/assets/cambridge-abtest/mentors/daniil-shcherbakov.webp";
import andrewHatcherImg from "@/assets/cambridge-abtest/mentors/andrew-hatcher.webp";
import annDavidsonImg from "@/assets/cambridge-abtest/mentors/ann-davidson.webp";
import moniqueBoddingtonImg from "@/assets/cambridge-abtest/mentors/monique-boddington.webp";

type Mentor = {
  name: string;
  title: string;
  image: string;
  bio: string;
  link?: string;
  linkedin?: string;
};

const mentors: Mentor[] = [
  {
    name: "Simon Stockley",
    title: "Management Practice Associate Professor, CJBS",
    image: simonStockleyImg,
    bio: "Simon is a leading entrepreneurship educator at Cambridge Judge Business School. After completing his MBA at Imperial College, he was awarded the Tanaka Prize for the highest performance in Entrepreneurship. He helped lead Imperial's MBA programme to top of the Financial Times rankings for entrepreneurship. A serial social entrepreneur himself, Simon has supported the launch of more than 100 start-ups and continues to mentor founders worldwide.",
    link: "https://www.jbs.cam.ac.uk/people/simon-stockley/",
  },
  {
    name: "Michael Grange",
    title: "CEO at Parker Veese Limited",
    image: michaelGrangeImg,
    bio: "Michael is an experienced executive in Lean and Agile transformation and the CEO of Parker Veese Limited. A Fellow of the Chartered Management Institute (FCMI), he advises organisations on AI strategy, operational excellence and digital transformation, helping leadership teams reimagine how they operate and grow.",
    linkedin: "#",
  },
  {
    name: "Dr Hamid Hashemi",
    title: "CEO of school.how",
    image: hamidHashemiImg,
    bio: "Dr Hamid Hashemi has more than 20 years of experience guiding students and professionals through career and education decisions. As founder and CEO of school.how, he has built a platform that helps thousands of young people discover the right academic and career pathways through personalised guidance and AI-powered insights.",
    linkedin: "#",
  },
  {
    name: "Daniil Shcherbakov",
    title: "Co-Founder & Chief Revenue Officer, Libi & Daughters",
    image: daniilShcherbakovImg,
    bio: "Daniil is a serial entrepreneur whose previous ventures include Fibrum and Radario. He has raised more than £3.5 million for his companies and currently serves as Co-Founder and Chief Revenue Officer of Libi & Daughters, a luxury lifestyle brand operating across Europe and the Middle East.",
    link: "https://libi.com/",
    linkedin: "#",
  },
  {
    name: "Andrew Hatcher",
    title: "Managing Director, The Applied Knowledge Network Limited; Entrepreneur and Mentor",
    image: andrewHatcherImg,
    bio: "Andrew is a seasoned entrepreneur, mentor and non-executive director. His earlier career included senior roles at Reuters, and he has since invested in and advised Asian venture capital funds, technology start-ups and global media businesses. He brings a wealth of cross-sector experience to early-stage founders.",
    linkedin: "#",
  },
  {
    name: "Ann Davidson",
    title: "LLB (Hons) PGDip Legal Practice, MBA — Head of Practice, CJBS Entrepreneurship Centre",
    image: annDavidsonImg,
    bio: "Ann leads the practice arm of the Entrepreneurship Centre at Cambridge Judge Business School, designing and delivering flagship programmes including Accelerate Cambridge, Ignite, Venture Creation and EnterpriseTECH. A trained lawyer and Design Futurist, she helps founders translate ambitious ideas into resilient, scalable ventures.",
    linkedin: "#",
  },
  {
    name: "Dr Monique Boddington",
    title: "Management Practice Associate Professor, CJBS; Director of the MSt in Entrepreneurship Programme",
    image: moniqueBoddingtonImg,
    bio: "Monique is an Associate Professor at Cambridge Judge Business School and Director of the MSt in Entrepreneurship. Her research bridges the lean start-up methodology, gender in entrepreneurship and the sociology of innovation, equipping the next generation of founders with both rigorous theory and practical tools.",
    link: "https://www.jbs.cam.ac.uk/people/monique-boddington/",
  },
];

const MentorsSection = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const [paused, setPaused] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const navigate = (dir: number) => {
    setDirection(dir);
    setCurrent((prev) => (prev + dir + mentors.length) % mentors.length);
  };

  const goTo = (index: number) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  useEffect(() => {
    if (paused) return;
    const interval = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % mentors.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [paused, current]);

  const mentor = mentors[current];
  const thumbs = Array.from({ length: 5 }, (_, i) => (current + 1 + i) % mentors.length);

  const slideVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
  };

  return (
    <section
      ref={sectionRef}
      className="relative pt-8 md:pt-12 pb-16 md:pb-20 px-6 bg-ivory overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-primary leading-tight">
            Teaching & Workshops
            <br />
            Contributors
          </h2>
          <div className="w-20 h-1 bg-cambridge-gold mt-6" />
        </motion.div>

        <div className="relative">
          <button
            onClick={() => navigate(-1)}
            className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 z-20 w-12 h-12 rounded-full bg-primary text-primary-foreground items-center justify-center hover:bg-primary/90 transition-all shadow-lg"
            aria-label="Previous contributor"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => navigate(1)}
            className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 z-20 w-12 h-12 rounded-full bg-primary text-primary-foreground items-center justify-center hover:bg-primary/90 transition-all shadow-lg"
            aria-label="Next contributor"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col"
            >
              {/* Top part: Image and Bio Grid */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-stretch">
                {/* Left: large portrait + mobile name */}
                <div className="md:col-span-5 flex flex-col">
                  <div className="aspect-[3/4] max-h-[400px] md:max-h-[420px] w-full rounded-2xl overflow-hidden shadow-xl bg-muted">
                    <img
                      src={mentor.image}
                      alt={mentor.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  {/* Mobile Name & Title */}
                  <div className="mt-6 md:hidden">
                    <h3 className="font-serif text-3xl text-primary mb-2">
                      {mentor.name}
                    </h3>
                    <p className="font-sans text-sm text-muted-foreground">
                      {mentor.title}
                    </p>
                  </div>
                </div>

                {/* Right: thumbnails + bio card */}
                <div className="md:col-span-7 flex flex-col gap-6">
                  <div className="grid grid-cols-5 gap-2">
                    {thumbs.map((idx) => (
                      <button
                        key={idx}
                        onClick={() => goTo(idx)}
                        className="aspect-[4/5] rounded-xl overflow-hidden bg-muted shadow-md hover:ring-2 hover:ring-primary transition-all"
                        aria-label={`View ${mentors[idx].name}`}
                      >
                        <img
                          src={mentors[idx].image}
                          alt={mentors[idx].name}
                          className="w-full h-full object-cover"
                          loading="lazy"
                          decoding="async"
                        />
                      </button>
                    ))}
                  </div>

                  <div className="bg-primary text-primary-foreground rounded-2xl p-5 md:p-6 shadow-xl flex-1 flex items-center">
                    <p className="font-sans text-sm md:text-base leading-relaxed text-primary-foreground/90">
                      {mentor.bio}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom part: Name and Title (desktop only, aligned under image) */}
              <div className="hidden md:grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 mt-6">
                <div className="md:col-span-5">
                  <h3 className="font-serif text-3xl md:text-4xl text-primary mb-2">
                    {mentor.name}
                  </h3>
                  <p className="font-sans text-sm md:text-base text-muted-foreground">
                    {mentor.title}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Mobile arrows */}
          <div className="flex md:hidden items-center justify-center gap-4 mt-8">
            <button
              onClick={() => navigate(-1)}
              className="w-11 h-11 rounded-full bg-primary text-primary-foreground flex items-center justify-center"
              aria-label="Previous contributor"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => navigate(1)}
              className="w-11 h-11 rounded-full bg-primary text-primary-foreground flex items-center justify-center"
              aria-label="Next contributor"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Dots */}
          <div className="flex items-center justify-center gap-2 mt-10">
            {mentors.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`transition-all duration-300 rounded-full ${
                  i === current
                    ? "w-8 h-2 bg-primary"
                    : "w-2 h-2 bg-primary/30 hover:bg-primary/50"
                }`}
                aria-label={`Go to contributor ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MentorsSection;
