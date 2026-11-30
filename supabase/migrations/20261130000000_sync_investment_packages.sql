-- Canonical investment programs:
--   Treasury Instruments      (Short duration) — $5,000
--   Public Infrastructure     (Long term)      — $10,000
--   Sovereign Allocations     (Diversified)    — $30,000
--   Government-linked Assets  (Curated)        — bespoke option, not a priced tier
-- This migration syncs both new and existing databases.
-- The table guard lets it run before the original settings migration.

CREATE TABLE IF NOT EXISTS public.platform_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text UNIQUE NOT NULL,
  value text NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now(),
  updated_by uuid
);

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

-- Schema guard: package amounts must always be stored as numeric strings.
-- Other platform settings are unaffected.
ALTER TABLE public.platform_settings
  DROP CONSTRAINT IF EXISTS platform_settings_package_amount_numeric_check;

ALTER TABLE public.platform_settings
  ADD CONSTRAINT platform_settings_package_amount_numeric_check
  CHECK (
    key NOT IN ('plan_1_amount', 'plan_2_amount', 'plan_3_amount')
    OR value ~ '^[0-9]+([.][0-9]+)?$'
  );
