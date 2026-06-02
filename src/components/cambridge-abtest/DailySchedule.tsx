import { useRef } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Block = { time: string; title: string; detail?: string };
type Day = { id: string; label: string; subtitle: string; blocks: Block[] };

const days: Day[] = [
  {
    id: "d1",
    label: "Day 1",
    subtitle: "Welcome to Cambridge",
    blocks: [
      { time: "Afternoon", title: "Arrival & Clare College Check-in" },
      { time: "Evening", title: "Welcome Dinner", detail: "Meet your cohort and the IGNITE faculty over a Formal Hall dinner." },
    ],
  },
  {
    id: "d2",
    label: "Day 2",
    subtitle: "Innovation & Idea Generation",
    blocks: [
      { time: "08:00", title: "Breakfast at Clare College" },
      { time: "09:30", title: "Opening Session — The Founder's Mindset", detail: "CJBS Entrepreneurship Centre" },
      { time: "11:30", title: "Workshop: From Insight to Idea" },
      { time: "14:00", title: "Team Formation & First Ideation Sprint" },
      { time: "17:00", title: "Cambridge Walking Tour" },
    ],
  },
  {
    id: "d3",
    label: "Day 3",
    subtitle: "Market Research",
    blocks: [
      { time: "09:30", title: "Workshop: Validating the Problem" },
      { time: "11:30", title: "Customer Interview Lab" },
      { time: "14:00", title: "Field Research in Cambridge City" },
      { time: "18:00", title: "Punting on the River Cam" },
    ],
  },
  {
    id: "d4",
    label: "Day 4",
    subtitle: "Business Model & Finance",
    blocks: [
      { time: "09:30", title: "Building a Business Model Canvas" },
      { time: "11:30", title: "Founder Finance: Unit Economics 101" },
      { time: "14:00", title: "Mentor Office Hours" },
      { time: "19:00", title: "Fitzwilliam Museum Visit" },
    ],
  },
  {
    id: "d5",
    label: "Day 5",
    subtitle: "Leadership & Influence",
    blocks: [
      { time: "09:30", title: "Personal Leadership Workshop" },
      { time: "11:30", title: "Storytelling for Founders" },
      { time: "14:00", title: "Pitch Coaching" },
      { time: "19:30", title: "Formal Hall Dinner" },
    ],
  },
  {
    id: "d6",
    label: "Day 6",
    subtitle: "Pitch Day",
    blocks: [
      { time: "09:00", title: "Final Rehearsals" },
      { time: "13:00", title: "Pitch Day at the Entrepreneurship Centre", detail: "Present to a panel of Cambridge entrepreneurs and CJBS faculty." },
      { time: "18:00", title: "Awards & Celebration Dinner" },
    ],
  },
  {
    id: "d7",
    label: "Day 7",
    subtitle: "Goodbyes & Departure",
    blocks: [
      { time: "09:00", title: "Closing Ceremony & Certificate Presentation" },
      { time: "11:00", title: "Group Photo on Clare College Bridge" },
      { time: "Afternoon", title: "Departures" },
    ],
  },
];

const DailySchedule = () => {
  const ref = useRef(null);

  return (
    <section id="schedule" ref={ref} className="py-14 md:py-20 bg-parchment-dark">
      <div className="max-w-6xl mx-auto px-6">
        <Tabs defaultValue="d1" className="w-full">
          <TabsList className="grid grid-cols-4 md:grid-cols-7 w-full bg-background border border-border h-auto p-1 mb-8 gap-1">
            {days.map((d) => (
              <TabsTrigger
                key={d.id}
                value={d.id}
                className="font-sans text-xs md:text-sm font-semibold py-2.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                {d.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {days.map((d) => (
            <TabsContent key={d.id} value={d.id} className="mt-0">
              <div className="bg-card border border-border rounded-2xl p-6 md:p-10 shadow-sm">
                <div className="mb-6">
                  <p className="font-sans text-xs uppercase tracking-[0.25em] text-primary font-semibold mb-2">
                    {d.label}
                  </p>
                  <h3 className="font-serif text-2xl md:text-3xl text-ivory-foreground">
                    {d.subtitle}
                  </h3>
                </div>
                <ol className="space-y-5">
                  {d.blocks.map((b, i) => (
                    <li
                      key={i}
                      className="grid grid-cols-[90px_1fr] md:grid-cols-[120px_1fr] gap-4 md:gap-6 pb-5 border-b border-border last:border-b-0 last:pb-0"
                    >
                      <span className="font-sans text-xs md:text-sm font-bold text-primary uppercase tracking-wider pt-0.5">
                        {b.time}
                      </span>
                      <div>
                        <p className="font-serif text-base md:text-lg text-ivory-foreground font-semibold">
                          {b.title}
                        </p>
                        {b.detail && (
                          <p className="font-sans text-sm text-ivory-foreground/65 mt-1 leading-relaxed">
                            {b.detail}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
};

export default DailySchedule;