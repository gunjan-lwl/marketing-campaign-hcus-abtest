import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Calendar, MapPin, Users, Clock, BookOpen, Home, Utensils, ShieldCheck } from "lucide-react";

const details = [
  { icon: Calendar, label: "Program Dates", value: "July 6 – July 17, 2026" },
  { icon: MapPin, label: "Location", value: "Harvard University, Cambridge MA" },
  { icon: Users, label: "Age Group", value: "14 – 18 years" },
  { icon: Clock, label: "Duration", value: "12 days, residential" },
  { icon: BookOpen, label: "Curriculum", value: "Leadership, public speaking, critical thinking, civic impact" },
  { icon: Home, label: "Accommodation", value: "On-campus Harvard residence halls" },
  { icon: Utensils, label: "Meals", value: "All meals included (Harvard dining)" },
  { icon: ShieldCheck, label: "Supervision", value: "24/7 residential staff & mentors" },
];

const included = ["Tuition", "Housing", "Meals", "Excursions", "Course Materials", "Certificate", "Mentor Sessions"];

const SummerCampOverview = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px", amount: 0.05 });

  return (
    <section id="overview" className="py-16 md:py-24 bg-ivory" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="uppercase tracking-[0.3em] font-sans mb-4 text-sm text-primary">PROGRAM OVERVIEW</p>
          <h2 className="font-serif text-4xl md:text-5xl text-ivory-foreground mb-4">
            Summer Camp Overview &amp; Details
          </h2>
          <div className="w-16 h-px bg-primary mx-auto mb-6" />
          <p className="font-sans text-base md:text-lg text-ivory-foreground/75 max-w-3xl mx-auto leading-relaxed">
            A 12-day immersive residential experience at Harvard University, designed to develop the next generation
            of confident, articulate, and globally-minded leaders.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {details.map((d, i) => (
            <motion.div
              key={d.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="bg-primary-foreground rounded-xl p-5 md:p-6 border border-ivory-foreground/5 shadow-sm hover:shadow-md transition-shadow flex items-start gap-4"
            >
              <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <d.icon className="w-5 h-5 text-primary" strokeWidth={1.5} />
              </div>
              <div className="min-w-0">
                <p className="uppercase tracking-[0.18em] text-xs text-primary/80 font-sans mb-1">{d.label}</p>
                <p className="font-serif text-base md:text-lg text-ivory-foreground leading-snug">{d.value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: details.length * 0.06 }}
          className="mt-12 text-center"
        >
          <p className="uppercase tracking-[0.25em] font-sans text-xs text-ivory-foreground/60 mb-4">
            What&rsquo;s Included
          </p>
          <div className="flex flex-wrap justify-center gap-2 md:gap-3">
            {included.map((item) => (
              <span
                key={item}
                className="px-4 py-1.5 rounded-full bg-primary-foreground border border-primary/20 text-sm font-sans text-ivory-foreground/80"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SummerCampOverview;
