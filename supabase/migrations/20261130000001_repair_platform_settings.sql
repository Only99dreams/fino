-- Repair / bootstrap migration.
-- Safe to run on an empty database or a partially configured one.
-- It creates the admin role dependencies and platform_settings table if they
-- are missing, then applies the canonical investment program values.

-- 1. app_role enum
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_type t
    JOIN pg_namespace n ON n.oid = t.typnamespace
    WHERE n.nspname = 'public' AND t.typname = 'app_role'
  ) THEN
    CREATE TYPE public.app_role AS ENUM ('admin', 'user');
  END IF;
END $$;

-- 2. user_roles table (required by has_role)
CREATE TABLE IF NOT EXISTS public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL DEFAULT 'user',
  UNIQUE (user_id, role)
);

ALTER TABLE public.user_roles ADD COLUMN IF NOT EXISTS user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public.user_roles ADD COLUMN IF NOT EXISTS role public.app_role NOT NULL DEFAULT 'user';

-- 3. has_role helper used by the settings RLS policies
CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  );
$$;

-- 4. platform_settings table
CREATE TABLE IF NOT EXISTS public.platform_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text UNIQUE NOT NULL,
  value text NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now(),
  updated_by uuid
);

ALTER TABLE public.platform_settings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can read settings" ON public.platform_settings;
DROP POLICY IF EXISTS "Admins can update settings" ON public.platform_settings;
DROP POLICY IF EXISTS "Admins can insert settings" ON public.platform_settings;

CREATE POLICY "Anyone can read settings"
  ON public.platform_settings FOR SELECT
  USING (true);

CREATE POLICY "Admins can update settings"
  ON public.platform_settings FOR UPDATE
  USING (public.has_role(auth.uid(), 'admin'::public.app_role));

CREATE POLICY "Admins can insert settings"
  ON public.platform_settings FOR INSERT
  WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));

-- 5. Canonical investment programs
INSERT INTO public.platform_settings (key, value, updated_at)
VALUES
  ('platform_name', 'FinovaAI', now()),
  ('support_email', 'support@finovaai.com', now()),
  ('disclaimer', 'Government backing applies to eligible programs only and does not guarantee returns. Past performance does not guarantee future results.', now()),
  ('plan_1_name', 'Treasury Instruments', now()),
  ('plan_1_amount', '5000', now()),
  ('plan_1_description', 'Short duration exposure to government-backed treasury instruments with transparent reporting.', now()),
  ('plan_2_name', 'Public Infrastructure', now()),
  ('plan_2_amount', '10000', now()),
  ('plan_2_description', 'Long term allocation across public infrastructure and treasury instruments.', now()),
  ('plan_3_name', 'Sovereign Allocations', now()),
  ('plan_3_amount', '30000', now()),
  ('plan_3_description', 'Diversified access to a broader mix of government-backed sovereign opportunities.', now()),
  ('curated_program_name', 'Government-linked Assets', now()),
  ('curated_program_description', 'Curated, tailored exposure to government-linked assets. Talk to our team for a bespoke mandate.', now())
ON CONFLICT (key) DO UPDATE
SET value = EXCLUDED.value,
    updated_at = EXCLUDED.updated_at;

-- 6. Schema guard: package amounts must remain numeric strings
ALTER TABLE public.platform_settings
  DROP CONSTRAINT IF EXISTS platform_settings_package_amount_numeric_check;

ALTER TABLE public.platform_settings
  ADD CONSTRAINT platform_settings_package_amount_numeric_check
  CHECK (
    key NOT IN ('plan_1_amount', 'plan_2_amount', 'plan_3_amount')
    OR value ~ '^[0-9]+([.][0-9]+)?$'
  );
