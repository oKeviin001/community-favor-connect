DROP POLICY IF EXISTS "Cliente cria pagamento próprio" ON public.payments;
REVOKE INSERT, UPDATE, DELETE ON public.payments FROM anon, authenticated, public;
GRANT SELECT ON public.payments TO authenticated;
GRANT ALL ON public.payments TO service_role;