-- Deixa a pessoa apagar a própria conta pelo app (botão em Você, Seu perfil).
-- Rode no SQL Editor do Supabase depois do esquema.sql e do suporte.sql.
-- Apagar o usuário leva junto tudo dele: registros, aparelhos, avisos e mensagens (on delete cascade).
create or replace function public.apagar_conta() returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'login' using errcode = '42501'; end if;
  delete from auth.users where id = auth.uid();
end $$;
revoke all on function public.apagar_conta() from public, anon;
grant execute on function public.apagar_conta() to authenticated;
