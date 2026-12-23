-- Números do app para quem cuida dele (a tela "Área do criador"). Só devolve contagens: nenhum registro, nome ou e-mail sai daqui.
create or replace function public.painel() returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare hoje date := (now() at time zone 'America/Sao_Paulo')::date;
begin
  if not public.sou_dono() then raise exception 'negado' using errcode = '42501'; end if;
  return jsonb_build_object(
    'contas', (select count(*) from auth.users),
    'novas', (select count(*) from auth.users where created_at > now() - interval '7 days'),
    'semana', (select count(distinct user_id) from public.registros where id <> 'config' and id between to_char(hoje - 6, 'YYYY-MM-DD') and to_char(hoje, 'YYYY-MM-DD')),
    'avisos', (select count(distinct user_id) from public.aparelhos),
    'dias', (select jsonb_agg(jsonb_build_object('d', to_char(g, 'YYYY-MM-DD'), 'n', (select count(*) from public.registros r where r.id = to_char(g, 'YYYY-MM-DD'))) order by g) from generate_series(hoje - 13, hoje, interval '1 day') g)
  );
end $$;
revoke all on function public.painel() from public, anon;
grant execute on function public.painel() to authenticated;
