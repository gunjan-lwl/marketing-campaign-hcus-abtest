import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Bed, UtensilsCrossed, ShieldCheck, Bus } from "lucide-react";
import clareHero from "@/assets/cambridge-abtest/accommodation/clare-hero.jpg";
import clareRoom from "@/assets/cambridge-abtest/accommodation/clare-room.jpg";

const features = [
  { icon: Bed, text: "Single occupancy fully furnished rooms" },
  { icon: UtensilsCrossed, text: "All meals included — breakfast, lunch & dinner" },
  { icon: ShieldCheck, text: "Supervised and safe environment" },
  { icon: Bus, text: "Airport pickup & drop-off included" },
];

const AccommodationSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px", amount: 0.05 });

  return (
    <section ref={ref} id="accommodation" className="bg-background">
      {/* Full-width hero image */}
      <div className="relative h-[420px] md:h-[520px] overflow-hidden">
        <img
          src={clareHero}
          alt="Clare College Old Court and punts on the River Cam"
          className="w-full h-full object-cover"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
        <div className="absolute bottom-8 left-0 right-0 max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xl md:text-2xl uppercase tracking-[0.35em] font-sans font-bold text-white mb-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
              Accommodation
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white leading-[1.05] drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
              Live at <span className="italic">Clare College</span>
            </h2>
          </motion.div>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-6xl mx-auto px-6 pt-8 md:pt-12 pb-20 md:pb-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left — Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-10">
              <p className="text-sm tracking-[0.3em] uppercase font-sans font-bold text-secondary mb-4">
                Clare College, University of Cambridge
              </p>
              <p className="text-base font-sans text-muted-foreground">
                Trinity Lane · Cambridge · CB2 1TL
              </p>
            </div>

            <p className="text-xl md:text-2xl font-sans text-foreground leading-relaxed mb-6">
              You will be residing in a single occupancy room for the duration of the programme at Clare College, University of Cambridge.
            </p>

            <p className="text-base md:text-lg font-sans text-muted-foreground leading-relaxed mb-6">
              Founded in 1326, Clare College is the second-oldest surviving college at the University of Cambridge. Clare provides accommodation for undergraduates for 3 years with the possibility of a 4th year for students on four-year courses. All first-year students live together in Memorial Court during term time.
            </p>

            <p className="text-base md:text-lg font-sans text-muted-foreground leading-relaxed mb-6">
              Memorial Court is just across the river from the central Old Court. From second year onwards, students have the option to live at Castle Court, Clare's undergraduate accommodation in Castle Street and Chesterton Lane. The accommodation at Castle Court ranges from purpose-built student dormitories to houses renovated and converted for student residence.
            </p>

            <p className="text-base md:text-lg font-sans text-foreground font-semibold mb-10">
              All student rooms are fully furnished.
            </p>

            <div className="bg-muted rounded-sm p-6 md:p-8 border-l-4 border-secondary">
              <p className="text-xs tracking-[0.2em] uppercase font-sans font-bold text-secondary mb-3">
                Check-in & Check-out
              </p>
              <p className="text-base md:text-lg font-sans text-foreground">
                Check-in: <span className="font-bold">19 July 2026 at 2:00 PM</span>
              </p>
              <p className="text-base md:text-lg font-sans text-foreground">
                Check-out: <span className="font-bold">25 July 2026 at 10:00 AM</span>
              </p>
            </div>
          </motion.div>

          {/* Right — Image + Features */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <img
              src={clareRoom}
              alt="Clare College room"
              className="rounded-sm shadow-lg w-full object-cover aspect-[4/3] mb-10"
              loading="lazy"
              decoding="async"
            />

            <div className="space-y-5">
              {features.map((f) => (
                <div key={f.text} className="flex items-center gap-5">
                  <div className="w-14 h-14 rounded-md bg-muted flex items-center justify-center flex-shrink-0">
                    <f.icon size={24} className="text-secondary" />
                  </div>
                  <span className="text-base md:text-lg font-sans text-foreground">{f.text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AccommodationSection;