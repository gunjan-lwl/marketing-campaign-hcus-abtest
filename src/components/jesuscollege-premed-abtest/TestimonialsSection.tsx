import { motion } from "framer-motion";
import { useRef, useState, useEffect, useCallback } from "react";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    quote: "Attending the Pre-Med Young Scholars program completely validated my desire to become a doctor. Analyzing mystery patient case studies and debating clinical ethics inside historic Jesus College courts was absolute gold.",
    name: "Eleanor S.",
    details: "Admitted to Oxford Medical School, Class of 2027",
    initials: "ES",
    bg: "bg-emerald-700",
    badge: "🏛 Oxford Medical School",
    badgeBg: "bg-emerald-50 text-emerald-800",
  },
  {
    quote: "The Capstone research project gave me a huge advantage in my application. Presenting our neuroethics research to a panel of Cambridge educators built a type of academic confidence I didn't know I had.",
    name: "Liam K.",
    details: "Grade 12, British School of Munich, Germany",
    initials: "LK",
    bg: "bg-sky-700",
    badge: "🎓 Cambridge Pre-Med Alumnus",
    badgeBg: "bg-blue-50 text-sky-800",
  },
  {
    quote: "The guest clinician sessions were incredible. We got to ask active surgeons direct questions about their career journeys. It stops feeling like a distant dream and starts feeling like an active roadmap.",
    name: "Zahra A.",
    details: "Grade 11, Global Academy, Dubai",
    initials: "ZA",
    bg: "bg-rose-800",
    badge: "🔬 Published Research at Age 18",
    badgeBg: "bg-amber-50 text-amber-800",
  },
];

const VISIBLE_COUNT = 3;
const AUTO_SCROLL_INTERVAL = 5000;

const TestimonialsSection = () => {
  const ref = useRef(null);
  const [page, setPage] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const totalPages = Math.ceil(testimonials.length / VISIBLE_COUNT);

  const next = useCallback(() => {
    setPage((p) => (p + 1) % totalPages);
  }, [totalPages]);

  const prev = useCallback(() => {
    setPage((p) => (p - 1 + totalPages) % totalPages);
  }, [totalPages]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(next, AUTO_SCROLL_INTERVAL);
    return () => clearInterval(timer);
  }, [isPaused, next]);

  const visibleTestimonials = testimonials.slice(
    page * VISIBLE_COUNT,
    page * VISIBLE_COUNT + VISIBLE_COUNT
  );

  return (
    <section id="testimonials" className="pt-16 md:pt-20 pb-8 md:pb-10 px-6 bg-ivory" ref={ref}>
      <div
        className="max-w-6xl mx-auto"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="mb-14 text-center">
          <p className="text-primary uppercase tracking-[0.3em] text-xs md:text-sm font-sans mb-4 font-semibold">
            Scholar Voices
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-ivory-foreground leading-tight">
            They arrived as students.<br />
            They left as <span className="italic text-primary">pre-med scholars.</span>
          </h2>
          <div className="w-12 h-[3px] bg-primary mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 min-h-[360px]">
          {visibleTestimonials.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card border border-border rounded-2xl p-6 md:p-8 flex flex-col justify-between"
            >
              <div>
                <Quote className="w-7 h-7 text-primary/25 mb-4" />
                <blockquote className="font-serif text-base text-ivory-foreground/80 leading-relaxed italic mb-6">
                  {item.quote}
                </blockquote>
              </div>

              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`w-10 h-10 rounded-full ${item.bg} flex items-center justify-center text-white text-xs font-bold shrink-0`}
                  >
                    {item.initials}
                  </div>
                  <div>
                    <p className="font-sans text-sm font-semibold text-ivory-foreground font-bold">
                      {item.name}
                    </p>
                    <p className="font-sans text-xs text-ivory-foreground/50">
                      {item.details}
                    </p>
                  </div>
                </div>

                <div
                  className={`inline-block rounded-full px-4 py-1.5 text-xs font-semibold ${item.badgeBg}`}
                >
                  {item.badge}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-6 mt-6 md:mt-8">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full border border-ivory-foreground/20 flex items-center justify-center text-ivory-foreground/40 hover:text-primary hover:border-primary/40 transition-all"
            aria-label="Previous"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === page
                    ? "w-8 bg-primary"
                    : "w-2 bg-ivory-foreground/20 hover:bg-ivory-foreground/40"
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="w-10 h-10 rounded-full border border-ivory-foreground/20 flex items-center justify-center text-ivory-foreground/40 hover:text-primary hover:border-primary/40 transition-all"
            aria-label="Next"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
