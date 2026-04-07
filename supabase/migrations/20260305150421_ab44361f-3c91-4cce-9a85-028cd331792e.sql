-- Check if SELECT policy exists, if not create it
CREATE POLICY "Public can read doctors" 
ON public.doctors 
FOR SELECT 
USING (true);
