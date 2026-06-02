import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import hcusLogo from "@/assets/hcus-abtest/hcus-logo-full.png";
import harvardSummerHero from "@/assets/hcus-abtest/harvard-summer-campus-hero.jpg";

const heroFormSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  mobileNumber: z
    .string()
    .trim()
    .min(1, "Mobile number is required")
    .max(20)
    .regex(/^[0-9+\s()-]+$/, "Digits, +, spaces only"),
  age: z
    .string()
    .trim()
    .min(1, "Age is required")
    .max(3)
    .regex(/^\d+$/, "Must be a number"),
  city: z.string().trim().min(1, "City is required").max(100),
  schoolName: z.string().trim().min(1, "School name is required").max(150),
});
type HeroForm = z.infer<typeof heroFormSchema>;

const WHATSAPP_LINK =
  "https://wa.me/15558256202?text=Hi%2C%20I%27m%20interested%20in%20the%20Harvard%20Summer%20Program.%20Could%20you%20share%20more%20details%3F";

const HeroSection = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<HeroForm>({ resolver: zodResolver(heroFormSchema) });

  const onSubmit = async (_data: HeroForm) => {
    // Trigger instant PDF brochure download (synchronously to preserve user activation context)
    try {
      const link = document.createElement("a");
      link.href = "/HCUS_Day_Camp_2026.pdf";
      link.download = "HCUS Day Camp 2026.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error("PDF download failed:", err);
    }

    await new Promise((r) => setTimeout(r, 400));
    try {
      (window as unknown as { dataLayer?: unknown[] }).dataLayer?.push({
        event: "hero_form_submit",
        variant: "hero-form-right",
      });
      sessionStorage.setItem("hcus_hero_submitted", "1");
    } catch {
      /* noop */
    }

    toast.success("Brochure downloaded successfully!");
    reset();
  };

  return (
    <section
      data-variant="hero-form-right"
      className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden px-4 sm:px-6 pt-32 pb-20"
    >
      <img
        src={harvardSummerHero}
        alt="Harvard University campus in summer"
        className="absolute inset-0 w-full h-full object-cover hero-kenburns"
        loading="eager"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(20,5,5,0.55)_0%,rgba(0,0,0,0.7)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.45)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.65)_0%,rgba(0,0,0,0.45)_30%,rgba(0,0,0,0.15)_60%,rgba(0,0,0,0)_85%)]" />
      <div className="relative z-10 w-full max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="bg-white rounded-2xl px-6 py-4 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.45)] ring-1 ring-black/5 w-[200px] sm:w-[240px] lg:w-[260px] mx-auto lg:mx-0 mb-6"
      >
        <img
          src={hcusLogo}
          alt="Harvard College Union Society"
          loading="eager"
          decoding="async"
          className="w-full h-auto object-contain"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 mb-8"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-400" />
        </span>
        <span className="font-sans text-[10px] sm:text-xs uppercase tracking-[0.25em] text-white/80 font-medium">
          Applications Now Open &nbsp;·&nbsp; Summer 2026 &nbsp;·&nbsp; Cohort Filling Fast
        </span>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="font-sans text-xs sm:text-sm md:text-base uppercase tracking-[0.35em] font-semibold mb-5"
        style={{ color: "hsl(var(--gold))" }}
      >
        Harvard College Union Society
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.7, ease: "easeOut" }}
        className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-bold text-white leading-[1.1] mb-6 max-w-3xl"
      >
        This summer, you don't just{" "}
        <span className="italic" style={{ color: "hsl(var(--gold))" }}>visit</span>{" "}
        Harvard.
        <br />
        You{" "}
        <span className="italic" style={{ color: "hsl(var(--gold))" }}>belong</span>{" "}
        here.
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.0 }}
        className="font-serif italic text-sm sm:text-base md:text-lg text-white/85 mb-8 max-w-2xl leading-relaxed [text-shadow:_0_1px_8px_rgba(0,0,0,0.5)]"
      >
        170 students. 30 countries. 8 days on campus where the next generation of world leaders stops waiting for permission — and starts leading.
      </motion.p>

        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="lg:col-span-5 w-full"
        >
          <div
            id="hero-form"
            className="rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-md p-6 sm:p-7 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)]"
          >
            <div className="mb-5 text-center">
              <p
                className="font-sans text-[10px] uppercase tracking-[0.3em] font-semibold mb-2"
                style={{ color: "hsl(var(--gold))" }}
              >
                Reserve Your Seat
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl text-white leading-tight">
                Request Program Info
              </h2>
              <p className="font-sans text-xs text-white/60 mt-2">
                Free to apply · Replies within 24 hours
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
              <div>
                <input
                  {...register("name")}
                  placeholder="Full Name"
                  autoComplete="name"
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[hsl(var(--gold))] focus:border-transparent"
                />
                {errors.name && (
                  <p className="text-orange-300 text-xs mt-1">{errors.name.message}</p>
                )}
              </div>
              <div>
                <input
                  {...register("email")}
                  type="email"
                  placeholder="Email Address"
                  autoComplete="email"
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[hsl(var(--gold))] focus:border-transparent"
                />
                {errors.email && (
                  <p className="text-orange-300 text-xs mt-1">{errors.email.message}</p>
                )}
              </div>
              <div>
                <input
                  {...register("mobileNumber")}
                  type="tel"
                  placeholder="Mobile Number"
                  autoComplete="tel"
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[hsl(var(--gold))] focus:border-transparent"
                />
                {errors.mobileNumber && (
                  <p className="text-orange-300 text-xs mt-1">{errors.mobileNumber.message}</p>
                )}
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-1">
                  <input
                    {...register("age")}
                    placeholder="Age"
                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[hsl(var(--gold))] focus:border-transparent"
                  />
                  {errors.age && (
                    <p className="text-orange-300 text-xs mt-1">{errors.age.message}</p>
                  )}
                </div>
                <div className="col-span-2">
                  <input
                    {...register("city")}
                    placeholder="City"
                    autoComplete="address-level2"
                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[hsl(var(--gold))] focus:border-transparent"
                  />
                  {errors.city && (
                    <p className="text-orange-300 text-xs mt-1">{errors.city.message}</p>
                  )}
                </div>
              </div>
              <div>
                <input
                  {...register("schoolName")}
                  placeholder="School Name"
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[hsl(var(--gold))] focus:border-transparent"
                />
                {errors.schoolName && (
                  <p className="text-orange-300 text-xs mt-1">{errors.schoolName.message}</p>
                )}
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-crimson hover:bg-crimson-light text-white px-6 py-3.5 rounded-lg font-sans text-sm font-bold uppercase tracking-[0.18em] transition-all duration-300 disabled:opacity-60"
              >
                {isSubmitting ? "Downloading..." : "Download Brochure →"}
              </button>
              <p className="font-sans text-[11px] text-white/50 text-center pt-1">
                Free · Instant access · We never share your details
              </p>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;