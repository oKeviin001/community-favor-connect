CREATE OR REPLACE FUNCTION public.is_active_provider(_uid uuid)
 RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $$
  select (_uid = auth.uid() or auth.uid() is null or public.is_admin(auth.uid()))
    and exists (select 1 from public.profiles p where p.id = _uid
      and p.tipo in ('entregador','ambos') and not p.bloqueado and not p.suspenso);
$$;
DROP POLICY IF EXISTS "Entregador vê pedidos atribuídos" ON public.orders;
CREATE POLICY "Entregador vê pedidos atribuídos" ON public.orders FOR SELECT TO authenticated
USING (auth.uid() = entregador_id AND EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND NOT p.bloqueado AND NOT p.suspenso));