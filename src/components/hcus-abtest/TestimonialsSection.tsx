import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect, useCallback } from "react";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    quote: "The Winter Camp was an incredible opportunity to meet and collaborate with students from all around the world. I also gained valuable knowledge that will support me throughout high school and university. My favorite activity was attending the Harvard vs. Brown hockey game — it was such a fun way to connect with the Harvard community through sports!",
    name: "Arthur Ulak",
    details: "Grade 8, Royal St George's College, Canada",
    initials: "AU",
    bg: "bg-emerald-700",
    badge: "🎓 Admitted to Harvard Class of 2027",
    badgeBg: "bg-red-50 text-primary",
  },
  {
    quote: "During the camp, I learned so much — from public speaking to policymaking and beyond. I'm incredibly grateful for this experience and for everyone who took the time to teach us these valuable lessons. I especially loved the outings after our lessons — they gave us the perfect opportunity to bond and create lasting memories.",
    name: "Miel del Pilar",
    details: "Grade 9, Assumption College, San Lorenzo, Philippines",
    initials: "MP",
    bg: "bg-sky-700",
    badge: "🏛 Full Scholarship, Oxford University",
    badgeBg: "bg-blue-50 text-sky-800",
  },
  {
    quote: "I discovered the art of socializing with peers from around the world and eagerly anticipated the hockey game. The program provided insights into public speaking, which is crucial as I aspire to apply to top universities. It's helping me prepare for my dream and fostering my independence.",
    name: "Najla Alfhaid",
    details: "Grade 10, King Faisal School, Saudi Arabia",
    initials: "NA",
    bg: "bg-rose-800",
    badge: "🎉 Founded $300K startup at age 19",
    badgeBg: "bg-amber-50 text-amber-800",
  },
  {
    quote: "The Winter Camp was an experience like no other! I had never left the United States before, but this week, I was surrounded by amazing new friends from all over the world. The classes were incredibly engaging and enjoyable, and I can't wait to apply what I learned in school and MUN!",
    name: "Ryann Holden",
    details: "Grade 11, Hopkins School, USA",
    initials: "RH",
    bg: "bg-violet-700",
    badge: "🌍 Selected for UN Youth Assembly",
    badgeBg: "bg-violet-50 text-violet-800",
  },
  {
    quote: "Everyone was so welcoming and kind! The biggest takeaway from this camp was how much it pushed me to speak up, understand my leadership style, and find ways to make my voice more impactful. My favorite activity was the Harvard Museum visit — I absolutely love botany and rocks, and it was the perfect place to explore both!",
    name: "Cici Liang",
    details: "Grade 10, Crofton House School, Canada",
    initials: "CL",
    bg: "bg-teal-700",
    badge: "🎓 Admitted to Stanford Class of 2028",
    badgeBg: "bg-red-50 text-primary",
  },
  {
    quote: "I learned so much, not just academically but also about myself. My self-confidence has grown, and I feel much more comfortable speaking in public. My favorite activity was ice skating — it was a new experience and something I hadn't tried before!",
    name: "Shivaansh Rathi",
    details: "Grade 10, MCTM International, India",
    initials: "SR",
    bg: "bg-amber-700",
    badge: "📚 Published research at age 17",
    badgeBg: "bg-amber-50 text-amber-800",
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
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <p className="text-primary uppercase tracking-[0.3em] text-xs md:text-sm font-sans mb-4 font-semibold">
            Alumni Voices
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-ivory-foreground leading-tight">
            They came as students.
            <br />
            They left as{" "}
            <span className="italic text-primary">leaders.</span>
          </h2>
          <div className="w-12 h-[3px] bg-primary mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 min-h-[380px]">
          {visibleTestimonials.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-primary-foreground border border-border rounded-2xl p-6 md:p-8 flex flex-col justify-between"
            >
              <div>
                <Quote className="w-7 h-7 text-primary/25 mb-4" />
                <blockquote className="font-serif text-base text-ivory-foreground/80 leading-relaxed italic mb-6">
                  {item.quote.length > 200
                    ? item.quote.slice(0, 200) + "…"
                    : item.quote}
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
                    <p className="font-sans text-sm font-semibold text-ivory-foreground">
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