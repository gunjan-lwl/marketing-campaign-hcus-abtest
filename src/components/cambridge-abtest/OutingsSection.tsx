import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin } from "lucide-react";
import punting from "@/assets/cambridge-abtest/punting.jpg";
import kingsChapel from "@/assets/cambridge-abtest/kings-chapel.jpg";
import tour from "@/assets/cambridge-abtest/cambridge-tour.jpg";
import fitz from "@/assets/cambridge-abtest/fitzwilliam-museum.jpg";
import formalHall from "@/assets/cambridge-abtest/formal-hall.jpg";
import cohort from "@/assets/cambridge-abtest/cohort-students.jpg";

const outings = [
  {
    title: "Punting on the Cam",
    location: "River Cam, Cambridge",
    description:
      "Glide past the Backs of the historic colleges on a traditional flat-bottomed boat — a Cambridge rite of passage.",
    image: punting,
  },
  {
    title: "King's College Chapel",
    location: "King's Parade, Cambridge",
    description:
      "Step inside the most iconic late-Gothic building in England — fan vaulting, stained glass, and 500 years of choral tradition.",
    image: kingsChapel,
  },
  {
    title: "Cambridge Walking Tour",
    location: "Old Town & The Backs",
    description:
      "A guided tour through 800 years of Cambridge — the oldest courts, the most famous alumni stories, and the city's hidden lanes.",
    image: tour,
  },
  {
    title: "Fitzwilliam Museum",
    location: "Trumpington Street",
    description:
      "One of Britain's finest art and antiquities museums — from Egyptian sarcophagi to Monet, all a short walk from CJBS.",
    image: fitz,
  },
  {
    title: "Formal Hall Dinner",
    location: "Clare College",
    description:
      "Candlelit, gowned, and centuries old — Formal Hall is one of the great Cambridge traditions you'll experience first-hand.",
    image: formalHall,
  },
  {
    title: "Free Time in Town",
    location: "Cambridge city centre",
    description:
      "Independent time to explore market square, college gardens, the bookshops on Trinity Street, and your favourite tea rooms.",
    image: cohort,
  },
];

const OutingsSection = () => {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "0px 0px -15% 0px", amount: 0.05 });

  return (
    <section
      ref={sectionRef}
      className="py-24 md:py-32 pb-12 md:pb-16 px-6 bg-ivory relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-primary uppercase tracking-[0.3em] text-sm md:text-base font-sans mb-4 font-semibold">
            Beyond the Classroom
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-ivory-foreground mb-6">
            Cultural Outings
          </h2>
          <div className="w-16 h-px bg-primary mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {outings.map((outing, i) => (
            <motion.div
              key={outing.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: Math.min(i * 0.06, 0.3) }}
              className="flex flex-col"
            >
              <div className="relative h-56 md:h-72 rounded-lg overflow-hidden mb-6">
                <img
                  src={outing.image}
                  alt={outing.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="w-full h-[2px] bg-primary mb-5" />
              <h3 className="font-serif text-xl md:text-2xl text-primary mb-2">{outing.title}</h3>
              <div className="flex items-start gap-2 text-ivory-foreground font-sans font-semibold text-sm md:text-base mb-3">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-primary/70" />
                <span>Location: {outing.location}</span>
              </div>
              <p className="font-sans text-muted-foreground leading-relaxed text-sm md:text-base">
                {outing.description}
              </p>
            </motion.div>
          ))}
        </div>

        <p className="text-center mt-10 font-serif text-lg md:text-xl text-primary/80 italic">
          …and more woven into the week.
        </p>
        <p className="text-center mt-4 font-sans text-sm md:text-base text-muted-foreground italic max-w-2xl mx-auto">
          *Tentative outings — subject to availability and weather.
        </p>
      </div>
    </section>
  );
};

export default OutingsSection;