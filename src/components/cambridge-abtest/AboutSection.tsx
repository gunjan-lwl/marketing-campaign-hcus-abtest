import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import cjbsBuilding from "@/assets/cambridge-abtest/cjbs-exterior.webp";

const highlights = [
  "Faculty-led lectures",
  "Hands-on workshops",
  "Real venture build",
];

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px", amount: 0.05 });

  return (
    <section id="about" className="pt-16 md:pt-24 pb-6 md:pb-8 bg-ivory" ref={ref}>
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p
            className="uppercase tracking-[0.3em] font-sans mb-4 text-xs sm:text-sm font-semibold"
            style={{ color: "hsl(var(--gold))" }}
          >
            The Experience
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-primary mb-5 leading-tight">
            About the Programme
          </h2>
          <div className="w-12 h-px mb-7" style={{ backgroundColor: "hsl(var(--gold))" }} />

          <p className="font-sans text-base md:text-lg text-ivory-foreground/80 leading-relaxed mb-5">
            Leveraging the Cambridge Judge Entrepreneurship Centre's access to academic
            faculty, research, and Cambridge's vibrant entrepreneurial ecosystem, this
            programme prepares students for their next academic and professional chapter —
            and gives them the tools to launch their own venture.
          </p>
          <p className="font-sans text-base md:text-lg text-ivory-foreground/80 leading-relaxed mb-7">
            Through immersive lectures, hands-on workshops, and supporting activities,
            students move through the full entrepreneurial process — identifying
            opportunities, exploring new ideas, and building the confidence and
            communication skills to thrive in innovative teams.
          </p>

          <div className="flex flex-wrap gap-2.5">
            {highlights.map((h) => (
              <span
                key={h}
                className="inline-flex items-center rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 font-sans text-xs sm:text-sm text-primary font-medium"
              >
                {h}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative"
        >
          <div className="rounded-2xl overflow-hidden shadow-xl lg:scale-105 lg:-mr-4">
            <img
              src={cjbsBuilding}
              alt="Cambridge Judge Business School exterior"
              className="w-full h-full object-cover aspect-[5/4]"
              loading="lazy"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;