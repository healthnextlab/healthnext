
-- Fix search_path for generate_quotation_id
CREATE OR REPLACE FUNCTION public.generate_quotation_id()
RETURNS TEXT
LANGUAGE plpgsql
SET search_path = public
AS $$
DECLARE
  seq_num INTEGER;
  year_str TEXT;
BEGIN
  year_str := TO_CHAR(NOW(), 'YYYY');
  SELECT COALESCE(MAX(CAST(SUBSTRING(quotation_id FROM 10) AS INTEGER)), 0) + 1
  INTO seq_num
  FROM public.quotations
  WHERE quotation_id LIKE 'HNQ-' || year_str || '-%';
  RETURN 'HNQ-' || year_str || '-' || LPAD(seq_num::TEXT, 5, '0');
END;
$$;
