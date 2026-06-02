import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect, useCallback } from "react";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

// NOTE: Replace these placeholder testimonials with real Cambridge alumni quotes.
const testimonials = [
  {
    quote:
      "IGNITE was the moment I realised I could actually start a company while still in school. The Cambridge mentors didn't talk to us like kids — they treated our ideas like real businesses, and pushed us to make them better.",
    name: "Aanya R.",
    details: "Year 12, Singapore",
    initials: "AR",
    bg: "bg-primary",
    badge: "🚀 Now running a youth-skills startup",
    badgeBg: "bg-primary/10 text-primary",
  },
  {
    quote:
      "Pitch Day at the Entrepreneurship Centre was terrifying and unforgettable. Standing in front of real Cambridge entrepreneurs and watching them take our idea seriously changed how I see myself.",
    name: "Daniel K.",
    details: "Grade 11, USA",
    initials: "DK",
    bg: "bg-secondary",
    badge: "🎓 Accepted to Wharton (early)",
    badgeBg: "bg-secondary/15 text-secondary-foreground",
  },
  {
    quote:
      "I came thinking I'd learn business. I left with a co-founder, a network across four continents, and a one-page plan I'm actually building this year.",
    name: "Mei L.",
    details: "Year 13, Hong Kong",
    initials: "ML",
    bg: "bg-primary",
    badge: "🌍 Global cohort, lifetime friendships",
    badgeBg: "bg-primary/10 text-primary",
  },
  {
    quote:
      "Living at Clare College, dining in Formal Hall, walking to class through King's Parade — Cambridge stops feeling like a place you visit and starts feeling like a place you belong.",
    name: "Omar B.",
    details: "Grade 12, UAE",
    initials: "OB",
    bg: "bg-secondary",
    badge: "🏛 Clare College alumnus",
    badgeBg: "bg-secondary/15 text-secondary-foreground",
  },
  {
    quote:
      "The SMART Goals workshop was the most useful single hour of my education. I use that framework every week now, in school, in my side project, in everything.",
    name: "Priya S.",
    details: "Year 12, India",
    initials: "PS",
    bg: "bg-primary",
    badge: "📈 Founded school enterprise society",
    badgeBg: "bg-primary/10 text-primary",
  },
  {
    quote:
      "I had never pitched anything in my life. By Day 6 I was on a stage in Cambridge, talking about my idea like I'd been doing it for years. That confidence didn't go away when I came home.",
    name: "Lukas H.",
    details: "Grade 11, Germany",
    initials: "LH",
    bg: "bg-secondary",
    badge: "🎤 Selected for TEDx Youth speaker",
    badgeBg: "bg-secondary/15 text-secondary-foreground",
  },
];

const VISIBLE_COUNT = 3;
const AUTO_SCROLL_INTERVAL = 5000;

const TestimonialsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px", amount: 0.05 });
  const [page, setPage] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const totalPages = Math.ceil(testimonials.length / VISIBLE_COUNT);

  const next = useCallback(() => setPage((p) => (p + 1) % totalPages), [totalPages]);
  const prev = useCallback(() => setPage((p) => (p - 1 + totalPages) % totalPages), [totalPages]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(next, AUTO_SCROLL_INTERVAL);
    return () => clearInterval(timer);
  }, [isPaused, next]);

  const visible = testimonials.slice(page * VISIBLE_COUNT, page * VISIBLE_COUNT + VISIBLE_COUNT);

  return (
    <section id="testimonials" className="pt-10 md:pt-14 pb-6 md:pb-8 px-6 bg-ivory" ref={ref}>
      <div
        className="max-w-6xl mx-auto"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <p className="text-primary uppercase tracking-[0.3em] text-xs md:text-sm font-sans mb-4 font-semibold">
            Alumni Voices
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-ivory-foreground leading-tight">
            They came as students.
            <br />
            They left as <span className="italic text-primary">founders.</span>
          </h2>
          <div className="w-12 h-[3px] bg-primary mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 min-h-[380px]">
          {visible.map((item, i) => (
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
                  {item.quote.length > 220 ? item.quote.slice(0, 220) + "…" : item.quote}
                </blockquote>
              </div>
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`w-10 h-10 rounded-full ${item.bg} flex items-center justify-center text-primary-foreground text-xs font-bold shrink-0`}
                  >
                    {item.initials}
                  </div>
                  <div>
                    <p className="font-sans text-sm font-semibold text-ivory-foreground">{item.name}</p>
                    <p className="font-sans text-xs text-ivory-foreground/50">{item.details}</p>
                  </div>
                </div>
                <div className={`inline-block rounded-full px-4 py-1.5 text-xs font-semibold ${item.badgeBg}`}>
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
                aria-label={`Go to page ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === page ? "w-8 bg-primary" : "w-2 bg-ivory-foreground/20 hover:bg-ivory-foreground/40"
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