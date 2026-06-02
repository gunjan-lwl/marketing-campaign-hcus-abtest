import { Calendar, MapPin, Users, Clock, Award, Shield, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

const details = [
  { icon: Calendar, label: "Program Dates", value: "August 9 – August 15, 2026" },
  { icon: MapPin, label: "Location", value: "Jesus College, University of Cambridge" },
  { icon: Users, label: "Age Group", value: "16 – 18 years" },
  { icon: Clock, label: "Duration", value: "7 days, fully residential" },
  { icon: FileText, label: "Deliverables", value: "Jesus College Intellectual Forum Certificate & Capstone Project" },
  { icon: Shield, label: "Cohort Size", value: "Strictly limited to 25 places" },
];

const inclusions = [
  "Pre-med academic curriculum",
  "Residential housing inside Jesus College courts",
  "All meals included (Jesus College historic dining hall)",
  "Extracurricular punting & walking tours",
  "Capstone project materials & supervision",
];

const scrollToHeroForm = (e: React.MouseEvent) => {
  e.preventDefault();
  const el = document.getElementById("hero-form");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "center" });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
};

const ProgramDetails = () => {
  return (
    <section id="details" className="py-20 md:py-28 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary uppercase tracking-[0.3em] text-xs sm:text-sm font-sans mb-4 font-semibold">
            Program Parameters
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground leading-tight">
            Immersion Overview &amp; Key Details
          </h2>
          <div className="w-12 h-[3px] bg-primary mx-auto mt-6" />
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch mb-16">
          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-5 items-stretch">
            {details.map((d, i) => (
              <div
                key={d.label}
                className="bg-ivory/40 rounded-2xl p-6 border border-primary/10 flex items-start gap-4 h-full"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <d.icon className="w-5 h-5 text-primary" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="uppercase tracking-[0.18em] text-[10px] text-primary/80 font-sans mb-1 font-bold">{d.label}</p>
                  <p className="font-serif text-base text-foreground font-semibold leading-snug">{d.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4 bg-primary text-primary-foreground rounded-2xl p-8 border border-primary-foreground/10 shadow-xl flex flex-col justify-between min-h-[350px]">
            <div>
              <p className="uppercase tracking-[0.25em] text-[10px] text-primary-foreground/70 font-sans mb-2 font-bold">Program Cost</p>
              <h3 className="font-serif text-4xl sm:text-5xl font-bold mb-6">£3,200</h3>
              <p className="font-sans text-xs uppercase tracking-widest text-primary-foreground/80 font-bold mb-4">What's Included</p>
              <ul className="space-y-3 font-sans text-sm text-primary-foreground/90 mb-8">
                {inclusions.map((item, idx) => (
                  <li key={idx} className="flex gap-2.5 items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Button
              onClick={scrollToHeroForm}
              className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground font-bold tracking-wider uppercase text-xs py-5 rounded-lg shadow-lg hover:shadow-xl transition-all"
            >
              Download Brochure
            </Button>
          </div>
        </div>

        <p className="text-center text-sm font-sans text-muted-foreground italic max-w-2xl mx-auto">
          *Admissions to the Jesus College Pre-Med Young Scholars programme are highly selective, with limited seats allocated on a rolling review basis. Apply early to secure your cohort place.
        </p>
      </div>
    </section>
  );
};

export default ProgramDetails;
