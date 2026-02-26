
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
  ('platform_name', 'ApexTrade'),
  ('support_email', 'support@apextrade.com'),
  ('disclaimer', 'Trading involves risk. Past performance does not guarantee future results. Invest responsibly.'),
  ('plan_1_name', 'Starter'),
  ('plan_1_amount', '1000'),
  ('plan_1_description', 'Perfect for beginners looking to explore AI-driven trading'),
  ('plan_2_name', 'Growth'),
  ('plan_2_amount', '2500'),
  ('plan_2_description', 'Ideal for experienced investors seeking consistent returns'),
  ('plan_3_name', 'Premium'),
  ('plan_3_amount', '5000'),
  ('plan_3_description', 'Maximum exposure with priority AI allocation');
