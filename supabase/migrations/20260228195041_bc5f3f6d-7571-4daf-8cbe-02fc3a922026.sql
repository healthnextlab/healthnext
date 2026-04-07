
-- Patients table
CREATE TABLE public.patients (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  phone_number TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.patients ENABLE ROW LEVEL SECURITY;

-- No public access - only service role via edge functions
CREATE POLICY "Deny all public access to patients"
  ON public.patients FOR ALL
  USING (false);

-- Reports table
CREATE TABLE public.reports (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  patient_id UUID NOT NULL REFERENCES public.patients(id) ON DELETE CASCADE,
  test_name TEXT NOT NULL,
  report_file_url TEXT,
  status TEXT NOT NULL DEFAULT 'processing' CHECK (status IN ('ready', 'processing')),
  upload_date TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Deny all public access to reports"
  ON public.reports FOR ALL
  USING (false);

-- OTP codes table
CREATE TABLE public.otp_codes (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  phone_number TEXT NOT NULL,
  code TEXT NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  verified BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.otp_codes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Deny all public access to otp_codes"
  ON public.otp_codes FOR ALL
  USING (false);

-- Index for OTP lookups
CREATE INDEX idx_otp_codes_phone ON public.otp_codes(phone_number, verified, expires_at);
CREATE INDEX idx_reports_patient ON public.reports(patient_id);

-- Private storage bucket for report PDFs
INSERT INTO storage.buckets (id, name, public) VALUES ('reports', 'reports', false);
