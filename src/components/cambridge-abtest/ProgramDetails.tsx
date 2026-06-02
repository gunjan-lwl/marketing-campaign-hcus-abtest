import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { UserCheck, MapPin, Calendar, Clock, Award, Banknote, Home } from "lucide-react";

const topItems = [
  {
    icon: UserCheck,
    label: "ELIGIBILITY",
    value: "15–18 years old",
  },
  {
    icon: MapPin,
    label: "VENUE",
    value:
      "Cambridge Judge Business School, University of Cambridge, Trumpington Street, UK",
  },
  {
    icon: Calendar,
    label: "DATES",
    value: "19th – 25th July, 2026 — Clare College",
  },
  {
    icon: Clock,
    label: "TIMING",
    value: "8 AM to 8 PM",
  },
];

const ProgramDetails = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px", amount: 0.05 });

  return (
    <section ref={ref} className="pt-8 md:pt-12 pb-16 md:pb-24 bg-[#003a70]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-ivory mb-3">
            Summer School Details
          </h2>
          <p className="font-sans text-lg md:text-xl text-ivory/85">
            Get ready to launch your entrepreneurial dream!
          </p>
        </motion.div>

        {/* Top row: 4 cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {topItems.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
              className="rounded-xl bg-card shadow-sm p-6 text-center border border-border/40 flex flex-col items-center"
            >
              <item.icon className="w-9 h-9 text-secondary mb-4" strokeWidth={1.5} />
              <p className="font-sans text-base font-bold uppercase tracking-[0.15em] text-ivory-foreground mb-3">
                {item.label}
              </p>
              <p className="font-sans text-base text-muted-foreground leading-relaxed">
                {item.value}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Middle row: 2 wider cards */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Certificate */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="rounded-xl bg-card shadow-sm p-8 text-center border border-border/40 flex flex-col items-center"
          >
            <Award className="w-10 h-10 text-secondary mb-5" strokeWidth={1.5} />
            <p className="font-sans text-base font-bold uppercase tracking-[0.15em] text-ivory-foreground mb-4">
              Certificate
            </p>
            <p className="font-sans text-base md:text-lg text-muted-foreground leading-relaxed">
              Upon completion of the programme, students will receive a{" "}
              <span className="text-secondary font-semibold">
                Certificate of Attendance from the Entrepreneurship Centre at Cambridge Judge Business School.
              </span>
            </p>
          </motion.div>

          {/* Application Deadline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.55 }}
            className="rounded-xl bg-card shadow-sm p-8 text-center border border-border/40 flex flex-col items-center"
          >
            <Banknote className="w-10 h-10 text-secondary mb-5" strokeWidth={1.5} />
            <h3 className="font-serif text-2xl md:text-3xl text-secondary font-semibold mb-3">
              Application Deadline – 30th April, 2026
            </h3>
            <p className="font-sans text-lg md:text-xl font-bold text-ivory-foreground mb-4">
              Application Fee: GBP 4500
            </p>
            <div className="space-y-3 font-sans text-base text-muted-foreground leading-relaxed">
              <p>
                The seats are limited and early applicants have a better chance of securing admission.
              </p>
              <p>
                Program Fee (covers academic fee, accommodation at Clare College, University of Cambridge, and meals for the programme)
              </p>
              <p>
                (We encourage that you apply promptly, as the admissions are on a rolling basis, the deadlines do not guarantee an admission to this programme).
              </p>
              <p>
                <span className="font-semibold text-ivory-foreground">Note:</span> We can process a full program refund till 28th June, 2026. After this, no refund will be initiated.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom row: Accommodation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.65 }}
          className="max-w-sm mx-auto rounded-xl bg-card shadow-sm p-6 text-center border border-border/40 flex flex-col items-center"
        >
          <Home className="w-9 h-9 text-secondary mb-4" strokeWidth={1.5} />
          <p className="font-sans text-base font-bold uppercase tracking-[0.15em] text-ivory-foreground mb-2">
            Accommodation
          </p>
          <p className="font-sans text-base text-muted-foreground leading-relaxed">
            Clare College, University of Cambridge
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ProgramDetails;