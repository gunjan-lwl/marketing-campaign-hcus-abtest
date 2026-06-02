import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Globe, MessageSquare, Award, Users, Lightbulb } from "lucide-react";

const benefits = [
  {
    icon: GraduationCap,
    title: "The Experience at Harvard",
    description: "Take sessions in a Harvard classroom and explore the campus learning environment.",
  },
  {
    icon: Globe,
    title: "Global Network",
    description: "Connect with peers from 30+ countries and build lifelong international friendships.",
  },
  {
    icon: MessageSquare,
    title: "Critical Thinking & Public Speaking",
    description: "Sharpen the skills that set future leaders apart — debate, analyse, and present with confidence.",
  },
  {
    icon: Award,
    title: "Official Harvard College Union Society Certificate",
    description: "Earn a certificate of completion to strengthen your academic portfolio.",
  },
  {
    icon: Users,
    title: "Harvard Student Mentors",
    description: "Learn directly from current Harvard students at the forefront of their fields.",
  },
  {
    icon: Lightbulb,
    title: "Community Impact Projects",
    description: "Collaborate on real initiatives that address local issues and create lasting change.",
  },
];

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px", amount: 0.05 });

  return (
    <section id="about" className="py-16 md:py-24 bg-ivory" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <p className="uppercase tracking-[0.3em] font-sans mb-4 text-sm text-primary">
            WHY THIS CAMP?
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-ivory-foreground mb-4">
            Why Attend the Camp at Harvard this Summer?
          </h2>
          <div className="w-16 h-px bg-primary mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="bg-primary-foreground rounded-xl p-6 md:p-8 shadow-sm border border-ivory-foreground/5 hover:shadow-md transition-shadow duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5">
                <b.icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-lg md:text-xl text-ivory-foreground font-semibold mb-2">{b.title}</h3>
              <p className="font-sans text-sm md:text-base text-ivory-foreground/70 leading-relaxed">{b.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;