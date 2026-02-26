
-- Referral bonuses table
CREATE TABLE public.referral_bonuses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  referrer_user_id uuid NOT NULL,
  referred_user_id uuid NOT NULL,
  deposit_id uuid REFERENCES public.deposits(id),
  bonus_amount numeric NOT NULL DEFAULT 0,
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

ALTER TABLE public.referral_bonuses ENABLE ROW LEVEL SECURITY;

-- Users can view their own bonuses (as referrer)
CREATE POLICY "Users can view own referral bonuses"
  ON public.referral_bonuses FOR SELECT
  USING (auth.uid() = referrer_user_id);

-- Admins can view all
CREATE POLICY "Admins can view all referral bonuses"
  ON public.referral_bonuses FOR SELECT
  USING (has_role(auth.uid(), 'admin'::app_role));

-- Admins can insert bonuses
CREATE POLICY "Admins can insert referral bonuses"
  ON public.referral_bonuses FOR INSERT
  WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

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
      VALUES (_referrer_id, NEW.user_id, NEW.id, _bonus);
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER trigger_referral_bonus
  AFTER UPDATE ON public.deposits
  FOR EACH ROW
  EXECUTE FUNCTION public.process_referral_bonus();
