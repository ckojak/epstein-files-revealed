ALTER TABLE public.payments ADD COLUMN email_access_token_hash text;
DROP INDEX public.payments_preference_idx;