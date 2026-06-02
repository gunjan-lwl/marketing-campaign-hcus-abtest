
-- Harvard applications table
CREATE TABLE public.harvard_applications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  batch TEXT,
  student_name TEXT,
  student_email TEXT,
  student_mobile TEXT,
  school_name TEXT,
  gender TEXT,
  city TEXT,
  country TEXT,
  class_level TEXT,
  parent_name TEXT,
  parent_mobile TEXT,
  parent_email TEXT,
  problem TEXT,
  scholarship_code TEXT,
  counsellor_name TEXT,
  counsellor_email TEXT
);

ALTER TABLE public.harvard_applications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public inserts" ON public.harvard_applications
  FOR INSERT TO anon, authenticated WITH CHECK (true);

-- Cambridge applications table
CREATE TABLE public.cambridge_applications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  student_name TEXT,
  student_email TEXT,
  student_mobile TEXT,
  school_name TEXT,
  city TEXT,
  country TEXT,
  grade TEXT,
  school_year TEXT,
  dob TEXT,
  age TEXT,
  gender TEXT,
  visa_status TEXT,
  parent_name TEXT,
  parent_mobile TEXT,
  parent_email TEXT,
  counsellor_name TEXT,
  counsellor_email TEXT,
  world_issue TEXT,
  anything_else TEXT,
  scholarship_code TEXT
);

ALTER TABLE public.cambridge_applications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public inserts" ON public.cambridge_applications
  FOR INSERT TO anon, authenticated WITH CHECK (true);
