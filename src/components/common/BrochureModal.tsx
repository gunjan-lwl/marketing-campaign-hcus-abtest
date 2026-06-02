import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Loader2 } from "lucide-react";

const formSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  city: z.string().trim().min(1, "City is required").max(100),
  schoolName: z.string().trim().min(1, "School name is required").max(150),
});

type FormData = z.infer<typeof formSchema>;

interface BrochureModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pdfUrl: string;
  pdfName: string;
  themeClass: string; // e.g. "cambridge-abtest-theme", "jesus-premed-theme"
  title: string;
  description: string;
  datalayerEvent: string;
  variantName: string;
  accentColorClass?: string; // e.g. "bg-secondary", "bg-primary"
}

const BrochureModal = ({
  open,
  onOpenChange,
  pdfUrl,
  pdfName,
  themeClass,
  title,
  description,
  datalayerEvent,
  variantName,
  accentColorClass = "bg-primary hover:bg-primary/90 text-primary-foreground",
}: BrochureModalProps) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(formSchema) });

  const onSubmit = async (_data: FormData) => {
    // Trigger PDF download synchronously
    try {
      const link = document.createElement("a");
      link.href = pdfUrl;
      link.download = pdfName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error("PDF download failed:", err);
    }

    await new Promise((r) => setTimeout(r, 450));

    try {
      (window as unknown as { dataLayer?: unknown[] }).dataLayer?.push({
        event: datalayerEvent,
        variant: variantName,
      });
    } catch {
      /* noop */
    }

    toast.success("Brochure downloaded successfully!");
    reset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={`${themeClass} sm:max-w-md border-white/10 bg-card text-card-foreground p-0 overflow-hidden rounded-2xl shadow-2xl`}
      >
        <div className="p-6 sm:p-8 bg-gradient-to-br from-card via-card/98 to-accent/5">
          <DialogHeader className="text-left mb-6">
            <p className="font-sans text-[10px] uppercase tracking-[0.3em] font-semibold text-primary mb-1">
              Curriculum &amp; Info
            </p>
            <DialogTitle className="font-serif text-2xl text-foreground leading-tight">
              {title}
            </DialogTitle>
            <DialogDescription className="text-muted-foreground font-sans text-sm pt-1">
              {description}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <input
                {...register("name")}
                placeholder="Student Name"
                autoComplete="name"
                className="w-full px-4 py-3 rounded-lg bg-background border border-input text-foreground placeholder:text-muted-foreground/60 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
              />
              {errors.name && <p className="text-destructive text-xs mt-1 font-sans">{errors.name.message}</p>}
            </div>

            <div>
              <input
                {...register("email")}
                type="email"
                placeholder="Email Address"
                autoComplete="email"
                className="w-full px-4 py-3 rounded-lg bg-background border border-input text-foreground placeholder:text-muted-foreground/60 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
              />
              {errors.email && <p className="text-destructive text-xs mt-1 font-sans">{errors.email.message}</p>}
            </div>

            <div>
              <input
                {...register("city")}
                placeholder="City / State"
                className="w-full px-4 py-3 rounded-lg bg-background border border-input text-foreground placeholder:text-muted-foreground/60 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
              />
              {errors.city && <p className="text-destructive text-xs mt-1 font-sans">{errors.city.message}</p>}
            </div>

            <div>
              <input
                {...register("schoolName")}
                placeholder="School Name"
                className="w-full px-4 py-3 rounded-lg bg-background border border-input text-foreground placeholder:text-muted-foreground/60 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
              />
              {errors.schoolName && <p className="text-destructive text-xs mt-1 font-sans">{errors.schoolName.message}</p>}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full ${accentColorClass} px-6 py-3.5 rounded-lg font-sans text-xs font-bold uppercase tracking-[0.18em] transition-all duration-300 disabled:opacity-60 flex items-center justify-center gap-2 shadow-md hover:shadow-lg`}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Sending...
                </>
              ) : (
                "Download Brochure"
              )}
            </button>

            <div className="flex items-center justify-between pt-2">
              <p className="font-sans text-[11px] text-muted-foreground/60">Your data is strictly confidential.</p>
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                className="font-sans text-[11px] text-muted-foreground hover:text-foreground underline-offset-2 hover:underline transition-colors"
              >
                Close
              </button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BrochureModal;
