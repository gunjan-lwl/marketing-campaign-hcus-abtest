import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  { step: "01", title: "Submit Lead", description: "Tell us a bit about yourself using the form at the top of this page." },
  { step: "02", title: "Receive Application Link", description: "Our team emails you the detailed IGNITE application within 24 hours." },
  { step: "03", title: "Complete Application", description: "Share your background, motivation, and the world problem you'd like to solve." },
  { step: "04", title: "Confirmation & Payment", description: "Once accepted, secure your seat with the GBP 4,500 programme fee." },
];

const scrollToHero = (e: React.MouseEvent) => {
  e.preventDefault();
  document.getElementById("hero-form")?.scrollIntoView({ behavior: "smooth", block: "center" });
};

const ApplicationProcess = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px", amount: 0.05 });

  return (
    <section className="py-12 md:py-16 px-6 bg-ivory" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <p className="text-primary uppercase tracking-[0.3em] text-sm md:text-base font-sans font-semibold mb-4">
            Admissions
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-ivory-foreground mb-6">
            Application Process
          </h2>
          <div className="w-16 h-px bg-primary mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-4 gap-8 mb-16">
          {steps.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="text-center relative"
            >
              <p className="font-serif text-5xl text-primary mb-4">{s.step}</p>
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-6 left-[calc(50%+3rem)] right-[-3rem] h-px bg-primary/40" />
              )}
              <h3 className="font-serif text-xl text-ivory-foreground mb-3">{s.title}</h3>
              <p className="text-ivory-foreground/60 text-base font-sans leading-relaxed">{s.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <a
            href="#hero-form"
            onClick={scrollToHero}
            className="inline-flex items-center gap-3 bg-primary text-primary-foreground font-sans font-bold text-base md:text-lg uppercase tracking-[0.15em] px-12 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            Start My Application
            <span className="text-xl">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default ApplicationProcess;