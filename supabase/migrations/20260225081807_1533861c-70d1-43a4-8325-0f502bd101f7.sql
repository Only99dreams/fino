
-- Platform settings table (key-value store for admin-configurable settings)
CREATE TABLE public.platform_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text UNIQUE NOT NULL,
  value text NOT NULL,
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_by uuid
);

-- Enable RLS
ALTER TABLE public.platform_settings ENABLE ROW LEVEL SECURITY;

-- Everyone can read settings (needed for wallet address on deposit page, plans, etc.)
CREATE POLICY "Anyone can read settings"
  ON public.platform_settings FOR SELECT
  USING (true);

-- Only admins can update settings
CREATE POLICY "Admins can update settings"
  ON public.platform_settings FOR UPDATE
  USING (has_role(auth.uid(), 'admin'::app_role));

-- Only admins can insert settings
CREATE POLICY "Admins can insert settings"
  ON public.platform_settings FOR INSERT
  WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

-- Seed default settings
INSERT INTO public.platform_settings (key, value) VALUES
  ('wallet_address', 'TXrZ9B8k7v2Lx5j3m9N6pQ1wR4tY7uI0oP'),
  ('profit_split_user', '70'),
  ('profit_split_platform', '30'),
  ('platform_name', 'FinovaAI'),
  ('support_email', 'support@finovaai.com'),
  ('disclaimer', 'Government backing applies to eligible programs only and does not guarantee returns. Investing involves risk. Past performance does not guarantee future results.'),
  ('plan_1_name', 'Treasury Instruments'),
  ('plan_1_amount', '5000'),
  ('plan_1_description', 'Short duration exposure to government-backed treasury instruments with transparent reporting.'),
  ('plan_2_name', 'Public Infrastructure'),
  ('plan_2_amount', '10000'),
  ('plan_2_description', 'Long term allocation across public infrastructure and treasury instruments.'),
  ('plan_3_name', 'Sovereign Allocations'),
  ('plan_3_amount', '30000'),
  ('plan_3_description', 'Diversified access to a broader mix of government-backed sovereign opportunities.'),
  ('curated_program_name', 'Government-linked Assets'),
  ('curated_program_description', 'Curated, tailored exposure to government-linked assets. Talk to our team for a bespoke mandate.');
