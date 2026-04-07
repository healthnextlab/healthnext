
-- Role enum
CREATE TYPE public.app_role AS ENUM ('admin', 'sales', 'reception');

-- User roles table
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL,
  UNIQUE (user_id, role)
);
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Security definer function for role checks
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  )
$$;

-- RLS for user_roles: users can read their own roles, admins can manage all
CREATE POLICY "Users can read own roles"
  ON public.user_roles FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Admins can manage all roles"
  ON public.user_roles FOR ALL
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- Test pricing table
CREATE TABLE public.test_pricing (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT NOT NULL UNIQUE,
  test_name TEXT NOT NULL,
  department TEXT NOT NULL,
  price INTEGER NOT NULL,
  discounted_price INTEGER,
  is_active BOOLEAN NOT NULL DEFAULT true,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.test_pricing ENABLE ROW LEVEL SECURITY;

-- All authenticated users can read test pricing
CREATE POLICY "Authenticated users can read test pricing"
  ON public.test_pricing FOR SELECT
  TO authenticated
  USING (true);

-- Only admins can modify test pricing
CREATE POLICY "Admins can manage test pricing"
  ON public.test_pricing FOR ALL
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- Quotations table
CREATE TABLE public.quotations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  quotation_id TEXT NOT NULL UNIQUE,
  salesperson_id UUID REFERENCES auth.users(id) NOT NULL,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  total_amount INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'converted', 'expired')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.quotations ENABLE ROW LEVEL SECURITY;

-- Sales can read their own quotations
CREATE POLICY "Sales can read own quotations"
  ON public.quotations FOR SELECT
  TO authenticated
  USING (
    salesperson_id = auth.uid()
    OR public.has_role(auth.uid(), 'admin')
    OR public.has_role(auth.uid(), 'reception')
  );

-- Sales can create quotations
CREATE POLICY "Sales can create quotations"
  ON public.quotations FOR INSERT
  TO authenticated
  WITH CHECK (
    salesperson_id = auth.uid()
    AND (public.has_role(auth.uid(), 'sales') OR public.has_role(auth.uid(), 'admin'))
  );

-- Reception and admin can update quotations (status changes)
CREATE POLICY "Reception and admin can update quotations"
  ON public.quotations FOR UPDATE
  TO authenticated
  USING (
    public.has_role(auth.uid(), 'reception')
    OR public.has_role(auth.uid(), 'admin')
  );

-- Quotation items table
CREATE TABLE public.quotation_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  quotation_id UUID REFERENCES public.quotations(id) ON DELETE CASCADE NOT NULL,
  test_pricing_id UUID REFERENCES public.test_pricing(id) NOT NULL,
  test_name TEXT NOT NULL,
  price INTEGER NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1
);
ALTER TABLE public.quotation_items ENABLE ROW LEVEL SECURITY;

-- Same access as quotations
CREATE POLICY "Users can read quotation items"
  ON public.quotation_items FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Sales can create quotation items"
  ON public.quotation_items FOR INSERT
  TO authenticated
  WITH CHECK (
    public.has_role(auth.uid(), 'sales')
    OR public.has_role(auth.uid(), 'admin')
  );

-- Profiles table for user display info
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  full_name TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read all profiles"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own profile"
  ON public.profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (user_id, full_name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email));
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- Quotation sequence function
CREATE OR REPLACE FUNCTION public.generate_quotation_id()
RETURNS TEXT
LANGUAGE plpgsql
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

-- Indexes
CREATE INDEX idx_quotations_phone ON public.quotations(customer_phone);
CREATE INDEX idx_quotations_status ON public.quotations(status);
CREATE INDEX idx_quotations_salesperson ON public.quotations(salesperson_id);
CREATE INDEX idx_test_pricing_department ON public.test_pricing(department);
CREATE INDEX idx_test_pricing_active ON public.test_pricing(is_active);
