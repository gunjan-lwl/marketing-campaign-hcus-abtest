import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState, useCallback } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import pitchPresentation from "@/assets/cambridge-abtest/gallery/pitch-presentation.jpg";
import mentorDiscussion from "@/assets/cambridge-abtest/gallery/mentor-discussion.jpg";
import judgeGate from "@/assets/cambridge-abtest/gallery/judge-business-school-gate.jpg";
import cohortLobby from "@/assets/cambridge-abtest/gallery/cohort-lobby.jpg";
import walkingTour from "@/assets/cambridge-abtest/gallery/walking-tour.jpg";
import diningHall from "@/assets/cambridge-abtest/gallery/dining-hall.jpg";
import classroomCollab from "@/assets/cambridge-abtest/gallery/classroom-collab.jpg";

type GalleryImage = {
  src: string;
  alt: string;
  caption: string;
  span?: "tall" | "normal";
};

const images: GalleryImage[] = [
  { src: judgeGate, alt: "Cohort outside Cambridge Judge Business School", caption: "Arrival at Cambridge Judge Business School", span: "tall" },
  { src: classroomCollab, alt: "Students collaborating in workshop", caption: "Workshop collaboration" },
  { src: mentorDiscussion, alt: "Mentor leading a discussion", caption: "Mentor-led discussion" },
  { src: pitchPresentation, alt: "Student pitching at the front of the room", caption: "Pitch presentations" },
  { src: cohortLobby, alt: "Cohort gathered in the CJBS lobby", caption: "Cohort moments at CJBS", span: "tall" },
  { src: walkingTour, alt: "Cambridge city walking tour", caption: "Cambridge walking tour" },
  { src: diningHall, alt: "Formal dining hall experience", caption: "Formal hall dinner" },
];

const GallerySection = () => {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "0px 0px -15% 0px", amount: 0.05 });
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const prev = useCallback(
    () => setActiveIndex((i) => (i === null ? i : (i - 1 + images.length) % images.length)),
    [],
  );
  const next = useCallback(
    () => setActiveIndex((i) => (i === null ? i : (i + 1) % images.length)),
    [],
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, prev, next, close]);

  return (
    <section ref={sectionRef} className="py-16 md:py-20 px-6 bg-ivory relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-primary uppercase tracking-[0.3em] text-sm md:text-base font-sans mb-4 font-semibold">
            Moments from Cambridge
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-ivory-foreground mb-6">
            Program Gallery
          </h2>
          <div className="w-16 h-px bg-primary mx-auto mb-6" />
          <p className="font-sans text-base md:text-lg text-muted-foreground italic max-w-2xl mx-auto">
            The IGNITE Young Minds Summer Programme at Cambridge Judge Entrepreneurship Centre.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-[220px] md:auto-rows-[260px] gap-4 md:gap-5">
          {images.map((img, i) => (
            <motion.button
              type="button"
              key={img.src}
              onClick={() => setActiveIndex(i)}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: Math.min(i * 0.05, 0.4) }}
              className={`group relative overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-shadow focus:outline-none focus:ring-2 focus:ring-primary/60 ${
                img.span === "tall" ? "row-span-2" : ""
              }`}
              aria-label={`Open image: ${img.caption}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-left translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all">
                <p className="font-serif text-white text-base md:text-lg drop-shadow">
                  {img.caption}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <Dialog open={activeIndex !== null} onOpenChange={(o) => !o && close()}>
        <DialogContent className="max-w-5xl w-[95vw] p-0 bg-transparent border-none shadow-none">
          {activeIndex !== null && (
            <div className="relative">
              <img
                src={images[activeIndex].src}
                alt={images[activeIndex].alt}
                className="w-full h-auto max-h-[85vh] object-contain rounded-lg bg-black"
              />
              <p className="font-serif text-white text-center mt-4 text-base md:text-lg">
                {images[activeIndex].caption}
              </p>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="absolute -top-3 -right-3 md:top-3 md:right-3 bg-primary text-primary-foreground rounded-full p-2 shadow-lg hover:scale-110 transition-transform"
              >
                <X className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={prev}
                aria-label="Previous image"
                className="absolute top-1/2 -translate-y-1/2 left-2 md:-left-4 bg-primary text-primary-foreground rounded-full p-3 shadow-lg hover:scale-110 transition-transform"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next image"
                className="absolute top-1/2 -translate-y-1/2 right-2 md:-right-4 bg-primary text-primary-foreground rounded-full p-3 shadow-lg hover:scale-110 transition-transform"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default GallerySection;