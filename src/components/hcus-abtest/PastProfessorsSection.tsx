import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const professors = [
  {
    name: "Danielle Allen",
    title: "Harvard University Professor",
    image: "/lovable-uploads/danielle-allen.png",
    bio: "Danielle Allen is the James Bryant Conant University Professor at Harvard University and Director of the Allen Lab for Democracy Renovation at Harvard Kennedy School. A leading scholar of political philosophy, ethics, and public policy, she is an award-winning author, democracy advocate, and civic education leader. She is the 2020 recipient of the Library of Congress' Kluge Prize and has played a major role in advancing democratic practice and public dialogue in the United States.",
  },
  {
    name: "James G. Anderson",
    title: "Harvard University Professor",
    image: "/lovable-uploads/james-anderson.png",
    bio: "James G. Anderson is the Philip S. Weld Professor at Harvard University, with appointments in Chemistry, Earth and Planetary Sciences, and Engineering. A member of the National Academy of Sciences, he is a highly decorated scientist recognized for major contributions to environmental science, climate research, and chemical sciences, and has advised U.S. Senate and House committees on energy and climate policy.",
  },
];

const PastProfessorsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px", amount: 0.05 });

  return (
    <section ref={ref} className="py-14 md:py-20 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-primary uppercase tracking-[0.3em] text-sm md:text-base font-sans mb-4">
            Distinguished Faculty
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-ivory-foreground mb-6">
            Former Program Lecturers
          </h2>
          <div className="w-16 h-px bg-primary mx-auto" />
        </motion.div>

        <div className="space-y-16 md:space-y-20">
          {professors.map((prof, i) => (
            <motion.article
              key={prof.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
              className={`flex flex-col md:flex-row items-center gap-10 md:gap-14 ${
                i % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className="w-56 h-56 md:w-64 md:h-64 rounded-full overflow-hidden ring-1 ring-black/10 shadow-lg shrink-0">
                <img
                  src={prof.image}
                  alt={prof.name}
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="font-serif text-2xl md:text-3xl text-ivory-foreground">
                  {prof.name}
                </h3>
                <p className="text-primary text-xs uppercase tracking-[0.25em] mt-1">
                  {prof.title}
                </p>
                <div className="w-12 h-px bg-primary/30 my-4 mx-auto md:mx-0" />
                <p className="text-ivory-foreground/75 leading-relaxed text-base">
                  {prof.bio}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PastProfessorsSection;