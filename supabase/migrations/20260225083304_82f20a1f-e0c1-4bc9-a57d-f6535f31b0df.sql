-- Referral bonuses table. Guards make this safe on fresh and partial databases.
-- deposit_id is text so it can reference deposits.id whether that column is
-- uuid or bigint in an existing database.

CREATE TABLE IF NOT EXISTS public.referral_bonuses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  referrer_user_id uuid NOT NULL,
  referred_user_id uuid NOT NULL,
  deposit_id text,
  bonus_amount numeric NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.referral_bonuses ADD COLUMN IF NOT EXISTS referrer_user_id uuid;
ALTER TABLE public.referral_bonuses ADD COLUMN IF NOT EXISTS referred_user_id uuid;
ALTER TABLE public.referral_bonuses ADD COLUMN IF NOT EXISTS deposit_id text;
ALTER TABLE public.referral_bonuses ADD COLUMN IF NOT EXISTS bonus_amount numeric NOT NULL DEFAULT 0;
ALTER TABLE public.referral_bonuses ADD COLUMN IF NOT EXISTS created_at timestamptz NOT NULL DEFAULT now();

-- Convert an older uuid deposit_id column to text, if present.
DO $$
DECLARE
  _deposit_id_type text;
BEGIN
  SELECT data_type INTO _deposit_id_type
  FROM information_schema.columns
  WHERE table_schema = 'public'
    AND table_name = 'referral_bonuses'
    AND column_name = 'deposit_id';

  IF _deposit_id_type = 'uuid' THEN
    ALTER TABLE public.referral_bonuses DROP CONSTRAINT IF EXISTS referral_bonuses_deposit_id_fkey;
    ALTER TABLE public.referral_bonuses
      ALTER COLUMN deposit_id TYPE text USING deposit_id::text;
  END IF;
END $$;

ALTER TABLE public.referral_bonuses ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view own referral bonuses" ON public.referral_bonuses;
DROP POLICY IF EXISTS "Admins can view all referral bonuses" ON public.referral_bonuses;
DROP POLICY IF EXISTS "Admins can insert referral bonuses" ON public.referral_bonuses;

-- Users can view their own bonuses (as referrer)
CREATE POLICY "Users can view own referral bonuses"
  ON public.referral_bonuses FOR SELECT
  USING (auth.uid() = referrer_user_id);

-- Admins can view all
CREATE POLICY "Admins can view all referral bonuses"
  ON public.referral_bonuses FOR SELECT
  USING (public.has_role(auth.uid(), 'admin'::app_role));

-- Admins can insert bonuses
CREATE POLICY "Admins can insert referral bonuses"
  ON public.referral_bonuses FOR INSERT
  WITH CHECK (public.has_role(auth.uid(), 'admin'::app_role));

-- System inserts via trigger (needs service role, so use security definer function)
CREATE OR REPLACE FUNCTION public.process_referral_bonus()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _referrer_id uuid;
  _bonus numeric;
BEGIN
  -- Only process when deposit is approved
  IF NEW.status = 'approved' AND (OLD.status IS NULL OR OLD.status <> 'approved') THEN
    -- Find referrer via profiles.referred_by
    SELECT referred_by INTO _referrer_id
    FROM public.profiles
    WHERE user_id = NEW.user_id;

    IF _referrer_id IS NOT NULL THEN
      -- 5% referral bonus
      _bonus := NEW.amount * 0.05;

      INSERT INTO public.referral_bonuses (referrer_user_id, referred_user_id, deposit_id, bonus_amount)
      VALUES (_referrer_id, NEW.user_id, NEW.id::text, _bonus);
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trigger_referral_bonus ON public.deposits;
CREATE TRIGGER trigger_referral_bonus
  AFTER UPDATE ON public.deposits
  FOR EACH ROW
  EXECUTE FUNCTION public.process_referral_bonus();
