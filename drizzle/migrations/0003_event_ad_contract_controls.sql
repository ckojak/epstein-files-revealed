ALTER TABLE public.ad_requests ADD COLUMN contracted_days integer, ADD COLUMN video_checked boolean NOT NULL DEFAULT false;
REVOKE UPDATE ON public.ad_requests FROM authenticated;