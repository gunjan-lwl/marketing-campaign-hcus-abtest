import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import ideaImg from "@/assets/cambridge-abtest/pillars/idea.webp";
import businessImg from "@/assets/cambridge-abtest/pillars/business.webp";
import leadershipImg from "@/assets/cambridge-abtest/pillars/leadership.webp";
import goalsImg from "@/assets/cambridge-abtest/pillars/goals.webp";
import cultureImg from "@/assets/cambridge-abtest/pillars/culture.webp";
import networkImg from "@/assets/cambridge-abtest/pillars/network.webp";

const pillars = [
  {
    image: ideaImg,
    title: "Problem Solving & Creative Thinking",
    body: "Develop the founder's mindset — spotting unmet needs, generating ideas at speed, and stress-testing them with rigor.",
  },
  {
    image: businessImg,
    title: "Core Business Skills",
    body: "Marketing, finance, operations, and strategy — the practical tools you'll need to turn an idea into a venture that ships.",
  },
  {
    image: leadershipImg,
    title: "Personal Leadership & Influencing",
    body: "Discover your leadership style, sharpen your storytelling, and learn to bring a team along with you.",
  },
  {
    image: goalsImg,
    title: "SMART Goals & Execution",
    body: "Translate ambition into Specific, Measurable, Achievable, Relevant, Time-bound milestones you can actually hit.",
  },
  {
    image: cultureImg,
    title: "Cultural Immersion",
    body: "Punting on the Cam, King's College Chapel, Cambridge walking tour, and Formal Hall dinners woven through the week.",
  },
  {
    image: networkImg,
    title: "Mentorship & Network",
    body: "1:1 office hours with Cambridge entrepreneurs, plus a global cohort of 50 future founders you'll keep building with.",
  },
];

const ProgrammeOverview = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px", amount: 0.05 });

  return (
    <section id="programme" className="pt-2 md:pt-4 pb-14 md:pb-20 bg-ivory" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-3 gap-8">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="bg-card rounded-xl p-6 md:p-7 border border-ivory-foreground/10 shadow-sm"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <img src={p.image} alt="" className="w-10 h-10 object-contain" loading="lazy" decoding="async" />
              </div>
              <h3 className="font-serif text-lg text-ivory-foreground font-semibold mb-2">
                {p.title}
              </h3>
              <p className="font-sans text-sm text-ivory-foreground/70 leading-relaxed">
                {p.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgrammeOverview;