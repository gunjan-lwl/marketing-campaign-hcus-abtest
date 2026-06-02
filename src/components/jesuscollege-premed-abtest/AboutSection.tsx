import { motion } from "framer-motion";
import { Award, BookOpen, Clock, ShieldCheck } from "lucide-react";

const cards = [
  {
    icon: BookOpen,
    title: "University Immersion",
    description: "Experience genuine college life, attending seminars led by Cambridge clinicians, researchers, and medical academics.",
  },
  {
    icon: Award,
    title: "Academic Edge",
    description: "Develop clinical reasoning, diagnostic frameworks, and diagnostic logic crucial for medical school applications.",
  },
  {
    icon: Clock,
    title: "Rigorous Capstone",
    description: "Complete a documented Capstone Research Project encompassing case analysis, genomics logic, and ethical reasoning.",
  },
  {
    icon: ShieldCheck,
    title: "Elite Mentorship",
    description: "Collaborate closely with Cambridge medical mentors and receive a Certificate of Attendance from Jesus College Intellectual Forum.",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-28 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-6">
            <p className="text-primary uppercase tracking-[0.3em] text-xs sm:text-sm font-sans mb-4 font-semibold">
              The Partnership
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground leading-[1.15] mb-6">
              About the Program
            </h2>
            <div className="w-12 h-[3px] bg-primary mb-8" />
            <p className="font-sans text-base md:text-lg text-muted-foreground leading-relaxed mb-6">
              The Pre-Med Young Scholars programme is a premier residential academic immersion delivered by Learn with Leaders in partnership with the Intellectual Forum at Jesus College, University of Cambridge.
            </p>
            <p className="font-sans text-base text-muted-foreground leading-relaxed">
              Specifically structured for ambitious high school students aged 16–18, the curriculum provides a rigorous university-style introduction to medical study. Scholars analyze patient case studies, debate complex bioethics, explore neuroscience and genomics, and complete a documented Capstone Research Project, earning an official Certificate of Attendance from the Intellectual Forum at Jesus College.
            </p>
          </div>
          <div className="lg:col-span-6 relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="/assets/jesuscollege-premed/jesus-college-meadow-2.jpg"
              alt="Students in Cambridge"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="p-6 rounded-2xl bg-ivory/50 border border-primary/10 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                <c.icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl text-foreground mb-3 font-semibold">{c.title}</h3>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed">{c.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
