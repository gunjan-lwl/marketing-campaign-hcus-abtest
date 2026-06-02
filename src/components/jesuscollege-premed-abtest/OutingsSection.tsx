import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const outings = [
  {
    title: "Formal Dining Hall",
    location: "Jesus College Dining Hall",
    description: "Experience the historic tradition of a formal dinner in a magnificent, medieval college setting.",
    image: "/assets/jesuscollege-premed/formal-dining-hall.jpg",
  },
  {
    title: "College Gardens",
    location: "Jesus College Walled Gardens",
    description: "Quiet afternoons in walled gardens that have inspired poets, scientists, and future doctors.",
    image: "/assets/jesuscollege-premed/jesus-college-garden-2.jpg",
  },
  {
    title: "Punting on the Cam",
    location: "River Cam, Cambridge",
    description: "An iconic Cambridge experience — glide along the tranquil waters of the River Cam past historic college backgrounds.",
    image: "/assets/jesuscollege-premed/punting-on-the-cam.jpg",
  },
];

const OutingsSection = () => {
  return (
    <section className="pt-12 md:pt-16 pb-12 md:pb-16 px-6 bg-primary-foreground relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary uppercase tracking-[0.3em] text-xs sm:text-sm font-sans mb-4 font-semibold">
            Beyond Seminars
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-ivory-foreground leading-tight">
            Cambridge Outings &amp; Traditions
          </h2>
          <div className="w-12 h-[3px] bg-primary mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {outings.map((outing, i) => (
            <motion.div
              key={outing.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col"
            >
              <div className="relative h-56 md:h-64 rounded-2xl overflow-hidden mb-6 shadow-md">
                <img
                  src={outing.image}
                  alt={outing.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="w-full h-[2px] bg-primary mb-5" />
              <h3 className="font-serif text-xl md:text-2xl text-primary mb-2 font-bold">{outing.title}</h3>
              <div className="flex items-start gap-2 text-ivory-foreground font-sans font-semibold text-sm md:text-base mb-3">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-primary/70" />
                <span>Location: {outing.location}</span>
              </div>
              <p className="font-sans text-muted-foreground leading-relaxed text-sm md:text-base">
                {outing.description}
              </p>
            </motion.div>
          ))}
        </div>

        <p className="text-center mt-10 font-serif text-lg md:text-xl text-primary/80 italic">…and many more!</p>
      </div>
    </section>
  );
};

export default OutingsSection;
