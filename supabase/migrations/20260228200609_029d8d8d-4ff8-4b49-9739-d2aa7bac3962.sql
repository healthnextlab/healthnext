
-- Allow admins to manage patients
CREATE POLICY "Admins can manage patients"
  ON public.patients FOR ALL
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Allow admins to manage reports
CREATE POLICY "Admins can manage reports"
  ON public.reports FOR ALL
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Storage policies for reports bucket - admin upload/read
CREATE POLICY "Admins can upload reports"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'reports' AND public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can read reports"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (bucket_id = 'reports' AND public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete reports"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'reports' AND public.has_role(auth.uid(), 'admin'));
