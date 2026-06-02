import { motion } from "framer-motion";
import { BookOpen, Activity, Globe, Compass, Award } from "lucide-react";

const days = [
  {
    day: "Monday",
    title: "Foundations of Medicine",
    icon: BookOpen,
    items: [
      "History of medicine and evolution of clinical care",
      "Introduction to basic clinical examination models",
      "Guest lecture by a leading Cambridge clinician",
      "Launch of the mystery patient clinical case study",
    ],
    evening: "Common room networking social",
  },
  {
    day: "Tuesday",
    title: "Developing the Clinical Mind",
    icon: Activity,
    items: [
      "Medical ethics deep-dive: autonomy, justice, beneficence",
      "Integrating patient perspective and values in diagnosis",
      "Medical communication and patient interaction workshop",
      "Practitioner panel Q&A: inside the surgical room",
    ],
    evening: "Punting excursion on the River Cam",
  },
  {
    day: "Wednesday",
    title: "Global Healthcare Systems",
    icon: Globe,
    items: [
      "Comparative analysis of global healthcare models",
      "Economics of public health and institutional policies",
      "Primary care structures and emergency medicine workflows",
      "Clinical logic: diagnostic reasoning seminar",
    ],
    evening: "Traditional trivia quiz night",
  },
  {
    day: "Thursday",
    title: "Advanced Medical Horizons",
    icon: Compass,
    items: [
      "Genomics and personalized medicine seminar",
      "Fundamentals of neuroanatomy and neuroscience",
      "Auditing cutting-edge medical publications",
      "Preparation of capstone study presentations",
    ],
    evening: "Cambridge walking ghost tour",
  },
  {
    day: "Friday",
    title: "Capstone & Graduation",
    icon: Award,
    items: [
      "Capstone presentations to faculty panel",
      "Ethical reasoning critique and peer review",
      "Reflections on the patient diagnostic journey",
      "Graduation ceremony and formal awards",
    ],
    evening: "Formal Hall Gala Dinner",
  },
];

const ProgrammeOverview = () => {
  const firstRow = days.slice(0, 3);
  const secondRow = days.slice(3, 5);

  return (
    <section id="programme" className="py-20 md:py-28 px-6 bg-ivory">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary uppercase tracking-[0.3em] text-xs sm:text-sm font-sans mb-4 font-semibold">
            The Curriculum
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-ivory-foreground leading-tight max-w-2xl mx-auto">
            Five Days. <span className="italic text-primary">Complete Academic Immersion.</span>
          </h2>
          <div className="w-12 h-[3px] bg-primary mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6 items-stretch">
          {firstRow.map((d, i) => (
            <motion.div
              key={d.day}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex flex-col bg-white border border-primary/5 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:scale-[1.02] transition-all duration-300 h-full"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-sans text-xs uppercase tracking-widest text-primary font-bold">{d.day}</span>
                <d.icon className="w-5 h-5 text-primary/70 shrink-0" />
              </div>
              <h3 className="font-serif text-lg text-foreground font-bold leading-tight mb-4 min-h-[48px]">{d.title}</h3>
              <ul className="space-y-3 font-sans text-xs sm:text-sm text-muted-foreground flex-grow mb-5">
                {d.items.map((item, idx) => (
                  <li key={idx} className="flex gap-2 items-start">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="border-t border-primary/5 pt-4 text-xs font-serif italic text-primary/80 text-center">
                {d.evening}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto items-stretch">
          {secondRow.map((d, i) => (
            <motion.div
              key={d.day}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i + 3) * 0.08 }}
              className="flex flex-col bg-white border border-primary/5 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:scale-[1.02] transition-all duration-300 h-full"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-sans text-xs uppercase tracking-widest text-primary font-bold">{d.day}</span>
                <d.icon className="w-5 h-5 text-primary/70 shrink-0" />
              </div>
              <h3 className="font-serif text-lg text-foreground font-bold leading-tight mb-4 min-h-[48px]">{d.title}</h3>
              <ul className="space-y-3 font-sans text-xs sm:text-sm text-muted-foreground flex-grow mb-5">
                {d.items.map((item, idx) => (
                  <li key={idx} className="flex gap-2 items-start">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="border-t border-primary/5 pt-4 text-xs font-serif italic text-primary/80 text-center">
                {d.evening}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgrammeOverview;
