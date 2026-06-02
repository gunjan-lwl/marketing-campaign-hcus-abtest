import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { CheckCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import harvardCampus from "@/assets/harvard-campus.jpg";
import hcusLogo from "@/assets/hcus-hero-logo.png";

import HarvardCarousel from "@/components/HarvardCarousel";

const DEADLINE = new Date("2026-04-30T23:59:59");

const batches = [
  "Batch 1: 22 June – 27 June 2026",
  "Batch 2: 29 June – 4 July 2026",
  "Batch 3: 6 July – 11 July 2026",
];

const cohorts = [
  { label: "Cohort 1", date: "Jun 22 – Jun 27, 2026" },
  { label: "Cohort 2", date: "Jun 29 – Jul 4, 2026" },
  { label: "Cohort 3", date: "Jul 6 – Jul 11, 2026" },
];

const classOptions = ["8th", "9th", "10th", "11th", "12th"];

interface FormState {
  batch: string;
  studentName: string;
  studentEmail: string;
  studentMobile: string;
  schoolName: string;
  gender: string;
  city: string;
  country: string;
  classLevel: string;
  parentName: string;
  parentMobile: string;
  parentEmail: string;
  problem: string;
  scholarshipCode: string;
  counsellorName: string;
  counsellorEmail: string;
}

const emptyForm: FormState = {
  batch: "",
  studentName: "",
  studentEmail: "",
  studentMobile: "",
  schoolName: "",
  gender: "",
  city: "",
  country: "",
  classLevel: "",
  parentName: "",
  parentMobile: "",
  parentEmail: "",
  problem: "",
  scholarshipCode: "",
  counsellorName: "",
  counsellorEmail: "",
};

const Index = () => {
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<FormState>({ ...emptyForm });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.batch) e.batch = "Select a batch";
    if (!form.studentName.trim()) e.studentName = "Required";
    if (!form.studentEmail.trim() || !/\S+@\S+\.\S+/.test(form.studentEmail)) e.studentEmail = "Valid email required";
    if (!form.studentMobile.trim()) e.studentMobile = "Required";
    if (!form.schoolName.trim()) e.schoolName = "Required";
    if (!form.gender) e.gender = "Required";
    if (!form.city.trim()) e.city = "Required";
    if (!form.country.trim()) e.country = "Required";
    if (!form.classLevel) e.classLevel = "Required";
    if (!form.parentName.trim()) e.parentName = "Required";
    if (!form.parentMobile.trim()) e.parentMobile = "Required";
    if (!form.parentEmail.trim() || !/\S+@\S+\.\S+/.test(form.parentEmail)) e.parentEmail = "Valid email required";
    if (!form.problem.trim()) e.problem = "Required";
    if (form.problem.trim().length > 2000) e.problem = "Max 2000 characters";
    if (form.counsellorEmail.trim() && !/\S+@\S+\.\S+/.test(form.counsellorEmail)) e.counsellorEmail = "Valid email required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    const { error } = await supabase.from("harvard_applications").insert([{
      batch: form.batch,
      student_name: form.studentName,
      student_email: form.studentEmail,
      student_mobile: form.studentMobile,
      school_name: form.schoolName,
      gender: form.gender,
      city: form.city,
      country: form.country,
      class_level: form.classLevel,
      parent_name: form.parentName,
      parent_mobile: form.parentMobile,
      parent_email: form.parentEmail,
      problem: form.problem,
      scholarship_code: form.scholarshipCode || null,
      counsellor_name: form.counsellorName || null,
      counsellor_email: form.counsellorEmail || null,
    }]);
    setSubmitting(false);
    if (error) {
      toast.error("Failed to submit application. Please try again.");
      return;
    }
    setSubmitted(true);
  };

  const update = (field: string, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => { const n = { ...e }; delete n[field]; return n; });
  };

  const handleOpenChange = (v: boolean) => {
    setOpen(v);
    if (!v) {
      setSubmitted(false);
      setForm({ ...emptyForm });
      setErrors({});
    }
  };

  return (
    <>
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <img src={harvardCampus} alt="Harvard campus" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/55" />

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto animate-fade-in">
          <div className="inline-flex items-center gap-4 mb-6 px-6 py-3 rounded-xl bg-white shadow-lg">
            <img src={hcusLogo} alt="HCUS Logo" className="h-16 object-contain" />
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white leading-tight mb-4 font-serif">
            Study Leadership at Harvard<br />– This Summer
          </h1>

          <p className="text-lg sm:text-xl text-white/85 mb-6">
            Ages 13–18 · Cohorts filling fast
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {cohorts.map((c) => (
              <span key={c.label} className="px-6 py-3 rounded-xl text-base font-medium bg-white/15 backdrop-blur-sm text-white border border-white/20 flex flex-col items-center">
                <span className="font-bold text-lg">{c.label}</span>
                <span className="text-sm text-white/80">{c.date}</span>
              </span>
            ))}
          </div>

          <Button
            onClick={() => setOpen(true)}
            className="text-lg px-8 py-6 rounded-lg font-semibold shadow-xl hover:scale-105 transition-transform"
            style={{ backgroundColor: "#A51C30", color: "white" }}
          >
            Apply by Apr 30 →
          </Button>
        </div>
      </div>

      <HarvardCarousel onApply={() => setOpen(true)} />

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
          {submitted ? (
            <div className="flex flex-col items-center py-8 gap-4 text-center">
              <CheckCircle className="h-16 w-16" style={{ color: "#A51C30" }} />
              <DialogTitle className="text-2xl font-bold">Application Received!</DialogTitle>
              <DialogDescription className="text-base">
                Thank you for applying to the HCUS Day Camp. We'll be in touch shortly via email.
              </DialogDescription>
              <Button onClick={() => handleOpenChange(false)} variant="outline" className="mt-2">Close</Button>
            </div>
          ) : (
            <>
              <DialogHeader>
                <DialogTitle className="text-xl font-bold">Apply to HCUS Day Camp</DialogTitle>
                <DialogDescription>Complete the form below. Fields marked * are required.</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-5 mt-2">
                {/* Batch Selection */}
                <Field label="Which DAY Camp batch do you want to apply for? *" error={errors.batch}>
                  <RadioGroup value={form.batch} onValueChange={(v) => update("batch", v)} className="space-y-2">
                    {batches.map((b) => (
                      <div key={b} className="flex items-center space-x-2">
                        <RadioGroupItem value={b} id={b} />
                        <Label htmlFor={b} className="font-normal cursor-pointer">{b}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                </Field>

                {/* Student Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Student's Name *" error={errors.studentName}>
                    <Input value={form.studentName} onChange={(e) => update("studentName", e.target.value)} maxLength={200} />
                  </Field>
                  <Field label="Student Email Address *" error={errors.studentEmail}>
                    <Input type="email" value={form.studentEmail} onChange={(e) => update("studentEmail", e.target.value)} maxLength={255} />
                  </Field>
                  <Field label="Student Mobile Number *" error={errors.studentMobile}>
                    <Input type="tel" value={form.studentMobile} onChange={(e) => update("studentMobile", e.target.value)} maxLength={20} />
                  </Field>
                  <Field label="School Name *" error={errors.schoolName}>
                    <Input value={form.schoolName} onChange={(e) => update("schoolName", e.target.value)} maxLength={200} />
                  </Field>
                </div>

                {/* Gender */}
                <Field label="Gender *" error={errors.gender}>
                  <RadioGroup value={form.gender} onValueChange={(v) => update("gender", v)} className="flex gap-4">
                    {["Male", "Female", "Prefer not to say"].map((g) => (
                      <div key={g} className="flex items-center space-x-2">
                        <RadioGroupItem value={g} id={`gender-${g}`} />
                        <Label htmlFor={`gender-${g}`} className="font-normal cursor-pointer">{g}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                </Field>

                {/* Location & Class */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Field label="State/Province/Region/City *" error={errors.city}>
                    <Input value={form.city} onChange={(e) => update("city", e.target.value)} maxLength={100} />
                  </Field>
                  <Field label="Country *" error={errors.country}>
                    <Input value={form.country} onChange={(e) => update("country", e.target.value)} maxLength={100} />
                  </Field>
                  <Field label="Currently studying in Class *" error={errors.classLevel}>
                    <Select value={form.classLevel} onValueChange={(v) => update("classLevel", v)}>
                      <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                      <SelectContent>
                        {classOptions.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </Field>
                </div>

                {/* Parent/Guardian Info */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Field label="Parent's/Guardian Name *" error={errors.parentName}>
                    <Input value={form.parentName} onChange={(e) => update("parentName", e.target.value)} maxLength={200} />
                  </Field>
                  <Field label="Parent's/Guardian Mobile *" error={errors.parentMobile}>
                    <Input type="tel" value={form.parentMobile} onChange={(e) => update("parentMobile", e.target.value)} maxLength={20} />
                  </Field>
                  <Field label="Parent's/Guardian Email *" error={errors.parentEmail}>
                    <Input type="email" value={form.parentEmail} onChange={(e) => update("parentEmail", e.target.value)} maxLength={255} />
                  </Field>
                </div>

                {/* Problem/Solution */}
                <Field label="What is one real-world problem you care deeply about, and what is a practical solution you would build to address it? *" error={errors.problem}>
                  <Textarea value={form.problem} onChange={(e) => update("problem", e.target.value)} maxLength={2000} rows={4} />
                </Field>

                {/* Optional fields */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Field label="Scholarship Code">
                    <Input value={form.scholarshipCode} onChange={(e) => update("scholarshipCode", e.target.value)} maxLength={50} placeholder="If applicable" />
                  </Field>
                  <Field label="School Counsellor/Principal Name">
                    <Input value={form.counsellorName} onChange={(e) => update("counsellorName", e.target.value)} maxLength={200} />
                  </Field>
                  <Field label="School Counsellor/Principal Email" error={errors.counsellorEmail}>
                    <Input type="email" value={form.counsellorEmail} onChange={(e) => update("counsellorEmail", e.target.value)} maxLength={255} />
                  </Field>
                </div>

                {/* Consent */}
                <div className="rounded-md border p-4 text-xs text-muted-foreground leading-relaxed">
                  <p className="font-semibold mb-1 text-foreground text-sm">Undertaking</p>
                  By submitting this application, I confirm that the information provided is accurate. I understand that this is an application for the HCUS Day Camp at Harvard University and that acceptance is subject to availability and selection criteria. I consent to being contacted via the email and phone details provided.
                </div>

                <Button type="submit" className="w-full font-semibold" style={{ backgroundColor: "#A51C30", color: "white" }}>
                  Submit Application
                </Button>
              </form>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

const Field = ({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) => (
  <div className="space-y-1.5">
    <Label className="text-sm font-medium">{label}</Label>
    {children}
    {error && <p className="text-xs font-medium text-destructive">{error}</p>}
  </div>
);

export default Index;
