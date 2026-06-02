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

import cjbsLogo from "@/assets/cjbs_logo.png";
import cambridgeBg from "@/assets/cambridge_bg.jpg";

const gradeOptions = ["9th", "10th", "11th", "12th", "13th"];
const schoolYearOptions = ["Year 9", "Year 10", "Year 11", "Year 12", "Year 13"];

interface FormState {
  studentName: string;
  studentEmail: string;
  studentMobile: string;
  schoolName: string;
  city: string;
  country: string;
  grade: string;
  schoolYear: string;
  dob: string;
  age: string;
  gender: string;
  visaStatus: string;
  parentName: string;
  parentMobile: string;
  parentEmail: string;
  counsellorName: string;
  counsellorEmail: string;
  worldIssue: string;
  anythingElse: string;
  scholarshipCode: string;
}

const emptyForm: FormState = {
  studentName: "",
  studentEmail: "",
  studentMobile: "",
  schoolName: "",
  city: "",
  country: "",
  grade: "",
  schoolYear: "",
  dob: "",
  age: "",
  gender: "",
  visaStatus: "",
  parentName: "",
  parentMobile: "",
  parentEmail: "",
  counsellorName: "",
  counsellorEmail: "",
  worldIssue: "",
  anythingElse: "",
  scholarshipCode: "",
};

const Cambridge = () => {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState<FormState>({ ...emptyForm });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.studentName.trim()) e.studentName = "Required";
    if (!form.studentEmail.trim() || !/\S+@\S+\.\S+/.test(form.studentEmail)) e.studentEmail = "Valid email required";
    if (!form.studentMobile.trim()) e.studentMobile = "Required";
    if (!form.schoolName.trim()) e.schoolName = "Required";
    if (!form.city.trim()) e.city = "Required";
    if (!form.country.trim()) e.country = "Required";
    if (!form.grade) e.grade = "Required";
    if (!form.schoolYear) e.schoolYear = "Required";
    if (!form.dob.trim()) e.dob = "Required";
    if (!form.age.trim()) e.age = "Required";
    if (!form.gender) e.gender = "Required";
    if (!form.visaStatus) e.visaStatus = "Required";
    if (!form.parentName.trim()) e.parentName = "Required";
    if (!form.parentMobile.trim()) e.parentMobile = "Required";
    if (!form.parentEmail.trim() || !/\S+@\S+\.\S+/.test(form.parentEmail)) e.parentEmail = "Valid email required";
    if (!form.worldIssue.trim()) e.worldIssue = "Required";
    if (form.worldIssue.trim().split(/\s+/).length > 200) e.worldIssue = "Max 200 words";
    if (form.counsellorEmail.trim() && !/\S+@\S+\.\S+/.test(form.counsellorEmail)) e.counsellorEmail = "Valid email required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    const { error } = await supabase.from("cambridge_applications").insert([{
      student_name: form.studentName,
      student_email: form.studentEmail,
      student_mobile: form.studentMobile,
      school_name: form.schoolName,
      city: form.city,
      country: form.country,
      grade: form.grade,
      school_year: form.schoolYear,
      dob: form.dob,
      age: form.age,
      gender: form.gender,
      visa_status: form.visaStatus,
      parent_name: form.parentName,
      parent_mobile: form.parentMobile,
      parent_email: form.parentEmail,
      counsellor_name: form.counsellorName || null,
      counsellor_email: form.counsellorEmail || null,
      world_issue: form.worldIssue,
      anything_else: form.anythingElse || null,
      scholarship_code: form.scholarshipCode || null,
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
        {/* Placeholder background — replace with Clare College image */}
        <img src={cambridgeBg} alt="Cambridge University" className="absolute inset-0 w-full h-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-black/55" />

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto animate-fade-in">
          <div className="inline-flex items-center gap-4 mb-6 px-6 py-3 rounded-xl bg-white shadow-lg">
            <img src={cjbsLogo} alt="Cambridge Judge Business School" className="h-20 object-contain" />
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white leading-tight mb-4 font-serif">
            Launch Your First Venture at <span className="text-red-500">Cambridge</span><br />– This Summer
          </h1>

          <p className="text-lg sm:text-xl text-white/85 mb-6 font-sans">
            Ages 15–18 · Jul 19 – Jul 25, 2026
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-8">
            <span className="px-6 py-3 rounded-xl text-base font-medium bg-white/15 backdrop-blur-sm text-white border border-white/20 flex flex-col items-center">
              <span className="font-bold text-lg font-serif">IGNITE Programme</span>
              <span className="text-sm text-white/80 font-sans">Jul 19 – Jul 25, 2026</span>
            </span>
          </div>

          <Button
            onClick={() => setOpen(true)}
            className="text-lg px-8 py-6 rounded-lg font-semibold shadow-xl hover:scale-105 transition-transform font-sans"
            style={{ backgroundColor: "#DC2626", color: "white" }}
          >
            Secure your spot →
          </Button>
        </div>
      </div>

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
          {submitted ? (
            <div className="flex flex-col items-center py-8 gap-4 text-center">
              <CheckCircle className="h-16 w-16" style={{ color: "#00546F" }} />
              <DialogTitle className="text-2xl font-bold">Application Received!</DialogTitle>
              <DialogDescription className="text-base">
                Thank you for applying to the IGNITE Young Minds Summer Camp at Cambridge. We'll be in touch shortly via email.
              </DialogDescription>
              <Button onClick={() => handleOpenChange(false)} variant="outline" className="mt-2">Close</Button>
            </div>
          ) : (
            <>
              <DialogHeader>
                <DialogTitle className="text-xl font-bold">Apply to IGNITE Young Minds Summer Camp</DialogTitle>
                <DialogDescription>Complete the form below. Fields marked * are required.</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-5 mt-2">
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

                {/* Location */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="State/Province/Region/City *" error={errors.city}>
                    <Input value={form.city} onChange={(e) => update("city", e.target.value)} maxLength={100} />
                  </Field>
                  <Field label="Country *" error={errors.country}>
                    <Input value={form.country} onChange={(e) => update("country", e.target.value)} maxLength={100} />
                  </Field>
                </div>

                {/* Grade & School Year */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Currently studying in Grade *" error={errors.grade}>
                    <Select value={form.grade} onValueChange={(v) => update("grade", v)}>
                      <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                      <SelectContent>
                        {gradeOptions.map((g) => <SelectItem key={g} value={g}>{g}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </Field>
                  <Field label="School Years *" error={errors.schoolYear}>
                    <Select value={form.schoolYear} onValueChange={(v) => update("schoolYear", v)}>
                      <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                      <SelectContent>
                        {schoolYearOptions.map((y) => <SelectItem key={y} value={y}>{y}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </Field>
                </div>

                {/* DOB & Age */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Date of Birth *" error={errors.dob}>
                    <Input type="date" value={form.dob} onChange={(e) => update("dob", e.target.value)} />
                  </Field>
                  <Field label="Current Age (as on 19 Jul 2026) *" error={errors.age}>
                    <Input value={form.age} onChange={(e) => update("age", e.target.value)} maxLength={3} placeholder="e.g. 16" />
                  </Field>
                </div>

                {/* Gender */}
                <Field label="Gender *" error={errors.gender}>
                  <RadioGroup value={form.gender} onValueChange={(v) => update("gender", v)} className="flex gap-4">
                    {["Male", "Female"].map((g) => (
                      <div key={g} className="flex items-center space-x-2">
                        <RadioGroupItem value={g} id={`cam-gender-${g}`} />
                        <Label htmlFor={`cam-gender-${g}`} className="font-normal cursor-pointer">{g}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                </Field>

                {/* UK Visa Status */}
                <Field label="Do you have a valid UK Visa? *" error={errors.visaStatus}>
                  <RadioGroup value={form.visaStatus} onValueChange={(v) => update("visaStatus", v)} className="space-y-2">
                    {["Yes", "No, I need to apply for one", "I don't require a UK Visa"].map((opt) => (
                      <div key={opt} className="flex items-center space-x-2">
                        <RadioGroupItem value={opt} id={`visa-${opt}`} />
                        <Label htmlFor={`visa-${opt}`} className="font-normal cursor-pointer">{opt}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                </Field>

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

                {/* Optional: Counsellor */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="School Counsellor Name">
                    <Input value={form.counsellorName} onChange={(e) => update("counsellorName", e.target.value)} maxLength={200} />
                  </Field>
                  <Field label="School Counsellor Email" error={errors.counsellorEmail}>
                    <Input type="email" value={form.counsellorEmail} onChange={(e) => update("counsellorEmail", e.target.value)} maxLength={255} />
                  </Field>
                </div>

                {/* Essay */}
                <Field label="What according to you is the most important issue in the world today? (max 200 words) *" error={errors.worldIssue}>
                  <Textarea value={form.worldIssue} onChange={(e) => update("worldIssue", e.target.value)} rows={4} />
                </Field>

                <Field label="Is there anything else you would like the admissions committee to know?">
                  <Textarea value={form.anythingElse} onChange={(e) => update("anythingElse", e.target.value)} rows={3} />
                </Field>

                {/* Scholarship Code */}
                <Field label="Scholarship Code">
                  <Input value={form.scholarshipCode} onChange={(e) => update("scholarshipCode", e.target.value)} maxLength={50} placeholder="If applicable" />
                </Field>

                {/* Consent */}
                <div className="rounded-md border p-4 text-xs text-muted-foreground leading-relaxed">
                  <p className="font-semibold mb-1 text-foreground text-sm">Undertaking</p>
                  By submitting this application, I confirm that the information provided is accurate. I understand that this is an application for the IGNITE Young Minds Summer Camp at Cambridge University and that acceptance is subject to availability and selection criteria. I consent to being contacted via the email and phone details provided.
                </div>

                <Button type="submit" className="w-full font-semibold" style={{ backgroundColor: "#00546F", color: "white" }}>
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

export default Cambridge;
