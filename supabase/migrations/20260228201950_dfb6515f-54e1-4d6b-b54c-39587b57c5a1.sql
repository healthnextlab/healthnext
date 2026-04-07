
-- Allow reception to manage patients and reports
CREATE POLICY "Reception can manage patients" ON public.patients
  FOR ALL USING (has_role(auth.uid(), 'reception'::app_role))
  WITH CHECK (has_role(auth.uid(), 'reception'::app_role));

CREATE POLICY "Reception can manage reports" ON public.reports
  FOR ALL USING (has_role(auth.uid(), 'reception'::app_role))
  WITH CHECK (has_role(auth.uid(), 'reception'::app_role));

-- Allow reception to upload/read/delete from reports storage bucket
CREATE POLICY "Reception can upload reports" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'reports' AND has_role(auth.uid(), 'reception'::app_role));

CREATE POLICY "Reception can read reports" ON storage.objects
  FOR SELECT USING (bucket_id = 'reports' AND has_role(auth.uid(), 'reception'::app_role));

CREATE POLICY "Reception can delete reports" ON storage.objects
  FOR DELETE USING (bucket_id = 'reports' AND has_role(auth.uid(), 'reception'::app_role));
