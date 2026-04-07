-- Drop the broken restrictive policies
DROP POLICY IF EXISTS "Anyone can read active doctors" ON public.doctors;
DROP POLICY IF EXISTS "Public can read doctors" ON public.doctors;
DROP POLICY IF EXISTS "Admins can manage doctors" ON public.doctors;

-- Recreate as PERMISSIVE policies
CREATE POLICY "Anyone can read active doctors"
ON public.doctors
FOR SELECT
TO anon, authenticated
USING (is_active = true);

CREATE POLICY "Admins can manage doctors"
ON public.doctors
FOR ALL
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role))
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));