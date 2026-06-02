import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

const leadSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  phone: z
    .string()
    .trim()
    .min(1, "Contact number is required")
    .max(20)
    .regex(/^[0-9+\s()-]+$/, "Digits, +, spaces only"),
  email: z.string().trim().email("Please enter a valid email").max(255),
});
type LeadForm = z.infer<typeof leadSchema>;

const SESSION_FLAG = "cam_lead_popup_shown";
const DISMISS_FLAG = "cam_lead_popup_dismissed_until";
const SUBMIT_FLAG = "cam_hero_submitted";
const SCROLL_THRESHOLD = 0.4;

const pushDataLayer = (event: string, extra: Record<string, unknown> = {}) => {
  try {
    (window as unknown as { dataLayer?: unknown[] }).dataLayer?.push({
      event,
      variant: "cambridge-lead-popup-v1",
      ...extra,
    });
  } catch {
    /* noop */
  }
};

const shouldSuppress = () => {
  try {
    if (sessionStorage.getItem(SESSION_FLAG)) return true;
    if (sessionStorage.getItem(SUBMIT_FLAG)) return true;
    const until = localStorage.getItem(DISMISS_FLAG);
    if (until && Number(until) > Date.now()) return true;
  } catch {
    /* noop */
  }
  return false;
};

const setDismissed = () => {
  try {
    const thirtyDays = 30 * 24 * 60 * 60 * 1000;
    localStorage.setItem(DISMISS_FLAG, String(Date.now() + thirtyDays));
  } catch {
    /* noop */
  }
};

const LeadPopup = () => {
  const [open, setOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LeadForm>({ resolver: zodResolver(leadSchema) });

  useEffect(() => {
    if (shouldSuppress()) return;

    const onScroll = () => {
      const scrolled = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total <= 0) return;
      if (scrolled / total >= SCROLL_THRESHOLD) {
        try {
          sessionStorage.setItem(SESSION_FLAG, "1");
        } catch {
          /* noop */
        }
        setOpen(true);
        pushDataLayer("cambridge_lead_popup_view");
        window.removeEventListener("scroll", onScroll);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) setDismissed();
  };

  const onSubmit = async (_data: LeadForm) => {
    await new Promise((r) => setTimeout(r, 400));
    pushDataLayer("cambridge_lead_popup_submit");
    setDismissed();
    try {
      sessionStorage.setItem(SUBMIT_FLAG, "1");
    } catch {
      /* noop */
    }
    toast.success("Sent! Check your inbox for the IGNITE Cambridge info pack.");
    reset();
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        data-variant="cambridge-lead-popup-v1"
        className="cambridge-abtest-theme sm:max-w-md border-white/10 bg-primary text-primary-foreground p-0 overflow-hidden"
      >
        <div className="bg-[linear-gradient(135deg,rgba(0,30,60,0.4)_0%,rgba(0,15,35,0.6)_100%)] p-6 sm:p-7">
          <DialogHeader className="text-left mb-4">
            <p
              className="font-sans text-[10px] uppercase tracking-[0.3em] font-semibold mb-1"
              style={{ color: "hsl(var(--gold))" }}
            >
              Free Info Pack
            </p>
            <DialogTitle className="font-serif text-2xl text-primary-foreground leading-tight">
              Get the Cambridge info pack
            </DialogTitle>
            <DialogDescription className="text-primary-foreground/70 font-sans text-sm pt-1">
              Curriculum, dates, fees & deadlines — sent instantly.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
            <div>
              <input
                {...register("name")}
                placeholder="Student Name"
                autoComplete="name"
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-primary-foreground placeholder:text-primary-foreground/50 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[hsl(var(--gold))] focus:border-transparent"
              />
              {errors.name && <p className="text-amber-200 text-xs mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <input
                {...register("phone")}
                type="tel"
                placeholder="Contact Number"
                autoComplete="tel"
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-primary-foreground placeholder:text-primary-foreground/50 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[hsl(var(--gold))] focus:border-transparent"
              />
              {errors.phone && <p className="text-amber-200 text-xs mt-1">{errors.phone.message}</p>}
            </div>
            <div>
              <input
                {...register("email")}
                type="email"
                placeholder="Email Address"
                autoComplete="email"
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-primary-foreground placeholder:text-primary-foreground/50 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[hsl(var(--gold))] focus:border-transparent"
              />
              {errors.email && <p className="text-amber-200 text-xs mt-1">{errors.email.message}</p>}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground px-6 py-3.5 rounded-lg font-sans text-sm font-bold uppercase tracking-[0.18em] transition-all duration-300 disabled:opacity-60"
            >
              {isSubmitting ? "Sending..." : "Send me the info"}
            </button>

            <div className="flex items-center justify-between pt-1">
              <p className="font-sans text-[11px] text-primary-foreground/50">No spam, ever.</p>
              <button
                type="button"
                onClick={() => handleOpenChange(false)}
                className="font-sans text-[11px] text-primary-foreground/60 hover:text-primary-foreground underline-offset-2 hover:underline"
              >
                Maybe later
              </button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LeadPopup;