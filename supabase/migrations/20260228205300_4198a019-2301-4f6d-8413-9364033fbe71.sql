
CREATE TABLE public.home_collections (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  address TEXT NOT NULL,
  area TEXT NOT NULL,
  selected_tests TEXT[] NOT NULL,
  preferred_date DATE NOT NULL,
  preferred_time_slot TEXT NOT NULL,
  special_instructions TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.home_collections ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit home collection request"
ON public.home_collections
FOR INSERT
WITH CHECK (true);

CREATE POLICY "Admin and reception can view home collections"
ON public.home_collections
FOR SELECT
USING (has_role(auth.uid(), 'admin'::app_role) OR has_role(auth.uid(), 'reception'::app_role));

CREATE POLICY "Admin and reception can update home collections"
ON public.home_collections
FOR UPDATE
USING (has_role(auth.uid(), 'admin'::app_role) OR has_role(auth.uid(), 'reception'::app_role));
