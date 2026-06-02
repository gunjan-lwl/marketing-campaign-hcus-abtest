import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import cjbs from "@/assets/cambridge-abtest/cjbs-building.jpg";
import workshop from "@/assets/cambridge-abtest/entrepreneurship-workshop.jpg";

const partners = [
  {
    name: "Cambridge Judge Business School",
    image: cjbs,
    body:
      "The University of Cambridge's world-leading business school. Consistently ranked among the top business schools globally, CJBS shapes the leaders, founders, and policy-makers driving the next generation of business.",
  },
  {
    name: "The Entrepreneurship Centre at CJBS",
    image: workshop,
    body:
      "The home of entrepreneurship at Cambridge — supporting students, alumni, and faculty to launch and scale ventures. The Centre's mentors, programmes, and network sit at the heart of IGNITE.",
  },
];

const PartnersSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px", amount: 0.05 });

  return (
    <section ref={ref} className="py-16 md:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="uppercase tracking-[0.3em] font-sans mb-4 text-sm text-primary font-semibold">
            Our Partners
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-ivory-foreground mb-4">
            Get to know the{" "}
            <span className="italic text-primary">organisations</span>
          </h2>
          <div className="w-16 h-px bg-primary mx-auto mt-6" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-10">
          {partners.map((p, i) => (
            <motion.article
              key={p.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="bg-card rounded-2xl overflow-hidden border border-ivory-foreground/10 shadow-sm flex flex-col"
            >
              <div className="h-56 md:h-64 overflow-hidden">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="p-6 md:p-8">
                <h3 className="font-serif text-xl md:text-2xl text-ivory-foreground font-semibold mb-3">
                  {p.name}
                </h3>
                <div className="w-10 h-px bg-primary/40 mb-4" />
                <p className="font-sans text-sm md:text-base text-ivory-foreground/70 leading-relaxed">
                  {p.body}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;