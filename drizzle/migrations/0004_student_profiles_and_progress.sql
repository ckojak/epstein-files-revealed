CREATE TABLE public.student_profiles (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  nome text NOT NULL DEFAULT '',
  email text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'pendente' CHECK (status IN ('pendente','aprovado','recusado')),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX student_profiles_status_created_idx ON public.student_profiles (status, created_at DESC);
GRANT SELECT ON public.student_profiles TO authenticated;
GRANT ALL ON public.student_profiles TO service_role;
ALTER TABLE public.student_profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY own_student_profile ON public.student_profiles FOR SELECT TO authenticated USING (user_id = (select auth.uid()));

CREATE TABLE public.course_progress (
  user_id uuid NOT NULL,
  curso_slug text NOT NULL,
  aula_id text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, curso_slug, aula_id)
);
GRANT SELECT, INSERT, DELETE ON public.course_progress TO authenticated;
GRANT ALL ON public.course_progress TO service_role;
ALTER TABLE public.course_progress ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.is_approved_student()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.student_profiles WHERE user_id = auth.uid() AND status = 'aprovado')
$$;
REVOKE EXECUTE ON FUNCTION public.is_approved_student() FROM public, anon;
GRANT EXECUTE ON FUNCTION public.is_approved_student() TO authenticated, service_role;

CREATE POLICY own_progress_select ON public.course_progress FOR SELECT TO authenticated USING (user_id = (select auth.uid()));
CREATE POLICY own_progress_insert ON public.course_progress FOR INSERT TO authenticated WITH CHECK (user_id = (select auth.uid()) AND (select public.is_approved_student()));
CREATE POLICY own_progress_delete ON public.course_progress FOR DELETE TO authenticated USING (user_id = (select auth.uid()));

CREATE OR REPLACE FUNCTION public.create_student_profile()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF lower(coalesce(NEW.email,'')) <> 'bmw.kojak@gmail.com' THEN
    INSERT INTO public.student_profiles (user_id, nome, email)
    VALUES (NEW.id, left(coalesce(NEW.raw_user_meta_data->>'nome',''),120), coalesce(NEW.email,''))
    ON CONFLICT (user_id) DO NOTHING;
  END IF;
  RETURN NEW;
END $$;
REVOKE EXECUTE ON FUNCTION public.create_student_profile() FROM public, anon, authenticated;
CREATE TRIGGER on_auth_user_created_student AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.create_student_profile();