DROP POLICY IF EXISTS "logados leem categorias" ON public.service_categories;
CREATE POLICY "active users read categories" ON public.service_categories
FOR SELECT TO authenticated
USING (
  public.is_admin(auth.uid())
  OR EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.bloqueado = false)
);