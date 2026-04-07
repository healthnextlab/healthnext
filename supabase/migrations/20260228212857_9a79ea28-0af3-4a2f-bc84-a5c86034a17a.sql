CREATE POLICY "Anyone can read active test pricing"
ON public.test_pricing
FOR SELECT
TO anon
USING (is_active = true);