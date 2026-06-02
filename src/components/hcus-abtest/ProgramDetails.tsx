import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Calendar, MapPin, GraduationCap, CheckCircle } from "lucide-react";
import programDetailsBg from "@/assets/hcus-abtest/program-details-bg.jpg";

const details = [
  { icon: Calendar, label: "Dates", value: "Cohort 1: 22 – 27 June 2026\nCohort 2: 29 June – 4 July 2026\nCohort 3: 6 – 11 July 2026" },
  { icon: MapPin, label: "Venue", value: "Harvard University\nCambridge, Massachusetts" },
  { icon: GraduationCap, label: "Eligibility", value: "Grades 8–12\nSchool Years 9–13" },
];

const feeInclusions = [
  "Full academic programme & workshops",
  "Airport transfers (Boston Logan)",
  "7 nights accommodation",
  "All meals (breakfast, lunch & dinner)",
  "Outings & excursions",
  "Official Harvard College Union Society certificate",
  "All programme materials",
];

const ProgramDetails = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px", amount: 0.05 });

  const scrollToHeroForm = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById("hero-form");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section ref={ref} className="relative bg-primary-foreground">
      <div className="relative w-full h-[350px] md:h-[500px] overflow-hidden">
        <img src={programDetailsBg} alt="Harvard University campus" className="w-full h-full object-cover" loading="lazy" decoding="async" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-transparent" />
      </div>

      <div className="relative px-4 md:px-8 -mt-32 md:-mt-40 pb-6 md:pb-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="max-w-6xl mx-auto bg-primary rounded-2xl px-5 sm:px-8 md:px-20 py-10 sm:py-14 md:py-20 shadow-2xl"
        >
          <div className="text-center mb-14">
            <p className="text-primary-foreground/60 font-sans text-sm uppercase tracking-[0.3em] mb-3">Harvard College Union Society</p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-primary-foreground mb-6">Summer Camp Overview & Details</h2>
            <div className="w-16 h-px bg-primary-foreground/30 mx-auto" />
          </div>

          <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-14">
            {details.map((detail, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.06 }}
                className={`flex-1 text-center py-10 md:py-0 md:px-8 ${i < details.length - 1 ? "border-b md:border-b-0 md:border-r border-primary-foreground/15" : ""}`}
              >
                <detail.icon className="w-8 h-8 text-secondary mx-auto mb-5" strokeWidth={1.5} />
                <p className="font-serif text-xl md:text-2xl text-primary-foreground font-semibold mb-4 whitespace-nowrap">{detail.label}</p>
                <div className="font-sans text-base md:text-lg text-primary-foreground/80 leading-relaxed whitespace-pre-line">
                  {detail.label === "Dates"
                    ? (
                      <>
                        {detail.value.split("\n").map((line) => (
                          <span key={line} className="block whitespace-nowrap">{line}</span>
                        ))}
                        <span className="block mt-3 text-secondary text-sm font-medium italic">Choose one of the three batches this summer.</span>
                      </>
                    )
                    : detail.value}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="max-w-3xl mx-auto p-5 sm:p-8 rounded-xl bg-primary-foreground/10 border border-primary-foreground/15"
          >
            <p className="text-secondary font-serif text-xl md:text-2xl font-semibold mb-5 text-center">Programme Fee</p>
            <div className="text-center mb-6">
              <span className="block text-primary-foreground/80 font-sans text-sm sm:text-base mb-2">Program Fee</span>
              <span className="font-serif text-3xl sm:text-4xl md:text-5xl text-primary-foreground font-bold">USD 1,500</span>
            </div>

            <p className="text-primary-foreground/70 font-sans text-sm font-semibold uppercase tracking-wider mb-3 text-center">What's Included</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {feeInclusions.map((item) => (
                <div key={item} className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-secondary mt-0.5 shrink-0" strokeWidth={2} />
                  <span className="font-sans text-sm text-primary-foreground/80">{item}</span>
                </div>
              ))}
            </div>

            <p className="text-sm text-secondary mt-5 font-sans font-medium text-center">Limited seats — download the brochure to learn more.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-center mt-12"
          >
            <a
              href="#hero-form"
              onClick={scrollToHeroForm}
              className="inline-flex items-center gap-3 bg-primary-foreground text-primary font-sans font-bold text-base md:text-lg uppercase tracking-[0.15em] px-12 py-5 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              Download Brochure
              <span className="text-xl">→</span>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProgramDetails;