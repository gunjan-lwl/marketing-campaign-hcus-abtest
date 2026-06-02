import { motion } from "framer-motion";
import activitiesDinner from "@/assets/cambridge-abtest/activities-dinner.jpg";
import activitiesPunting from "@/assets/cambridge-abtest/activities-punting.jpg";
import activitiesCampus from "@/assets/cambridge-abtest/activities-campus.jpg";
import activitiesMuseum from "@/assets/cambridge-abtest/activities-museum.jpg";
import activitiesDining from "@/assets/cambridge-abtest/activities-dining.jpg";

const photos = [
  { src: activitiesCampus, alt: "Students on Cambridge campus", label: "Campus Tour", desc: "Campus Tour of Cambridge covering its history and notable sights" },
  { src: activitiesPunting, alt: "Students punting on the River Cam", label: "Punting", desc: "Punting on the River Cam" },
  { src: activitiesMuseum, alt: "Cambridge museum visit", label: "Museum Visit", desc: "Excursion to Cambridge Museums" },
  { src: activitiesDinner, alt: "Students at College Dinner", label: "College Dinner", desc: "College Dinner" },
  { src: activitiesDining, alt: "Students enjoying evening activities", label: "Evening Activities", desc: "Variety of daily evening activities (Tenpin bowling, sports, quiz)" },
];

const doubled = [...photos, ...photos];

const ActivitiesSection = () => (
  <section id="activities" className="bg-primary">
    <div className="container mx-auto px-4 lg:px-8 pt-16 pb-8">
      <motion.div className="text-center max-w-4xl mx-auto mb-8" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-primary-foreground leading-[1.05] mb-8">
          Out of Class <span className="italic text-white">Activities</span>
        </h2>
        <p className="text-xl font-sans text-primary-foreground/80 leading-relaxed">
          Certified tour guides from University of Cambridge will lead excursions in Cambridge and other destinations. Together with your fellow students, you will enjoy an inspirational and fun programme of activities such as punting, trips to Cambridge, sports, and more.
        </p>
      </motion.div>
    </div>

    <div className="container mx-auto px-4 lg:px-8 pb-28">
      <div className="overflow-hidden rounded-sm">
        <motion.div
          className="flex gap-4"
          animate={{ x: [0, -(photos.length * 320)] }}
          transition={{ duration: 20, ease: "linear", repeat: Infinity }}
        >
          {doubled.map((p, i) => (
            <div key={i} className="relative flex-shrink-0 w-[300px] aspect-[3/4] rounded-sm overflow-hidden bg-neutral-900">
              <img src={p.src} alt={p.alt} className="w-full h-full object-cover" />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/95 via-black/80 to-transparent p-5 pt-24">
                <h3 className="text-white font-serif text-xl font-bold drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">{p.label}</h3>
                <p className="text-white/90 font-sans text-sm mt-1.5 leading-snug drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">{p.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  </section>
);

export default ActivitiesSection;