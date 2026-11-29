REVOKE ALL ON public.payments, public.submission_uploads FROM anon, authenticated;
REVOKE ALL ON public.terms_acceptances, public.ad_requests, public.speaker_applications, public.user_roles FROM anon;
REVOKE INSERT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER ON public.terms_acceptances, public.user_roles FROM authenticated;
REVOKE ALL ON public.configuracoes_pagamento FROM anon, authenticated;
GRANT SELECT ON public.configuracoes_pagamento TO anon, authenticated;
GRANT ALL ON public.configuracoes_pagamento TO service_role;
ALTER TABLE public.configuracoes_pagamento ENABLE ROW LEVEL SECURITY;
CREATE POLICY public_payment_config ON public.configuracoes_pagamento FOR SELECT TO anon, authenticated USING(true);