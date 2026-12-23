-- Banco do Meu Bolota. Rode este arquivo primeiro e depois o suporte.sql, no SQL Editor do seu projeto Supabase.
-- Cada pessoa só lê e grava as próprias linhas (RLS). Toda gravação passa por função, nunca por insert direto.

-- Um registro por dia ('2026-12-23') e um 'config' com o plano da pessoa.
create table if not exists public.registros (
  user_id uuid not null references auth.users(id) on delete cascade,
  id text not null check (id = 'config' or id ~ '^\d{4}-\d{2}-\d{2}$'),
  dados jsonb not null default '{}' check (jsonb_typeof(dados) = 'object' and octet_length(dados::text) <= 65536),
  primary key (user_id, id)
);
-- Aparelhos que aceitaram receber avisos (Web Push).
create table if not exists public.aparelhos (
  endpoint text primary key check (char_length(endpoint) <= 2000 and endpoint like 'https://%'),
  user_id uuid not null references auth.users(id) on delete cascade,
  dados jsonb not null check (octet_length(dados::text) <= 4096)
);
create index if not exists aparelhos_user on public.aparelhos (user_id);
-- Evita mandar o mesmo aviso duas vezes. Só o servidor usa.
create table if not exists public.avisos_enviados (
  user_id uuid not null references auth.users(id) on delete cascade,
  dia text not null,
  tipo text not null,
  primary key (user_id, dia, tipo)
);
-- Chaves do Web Push e senha do agendamento. Só o servidor lê. A função cria a chave 'vapid' sozinha.
create table if not exists public.segredos (nome text primary key, valor text not null);

alter table public.registros enable row level security;
alter table public.aparelhos enable row level security;
alter table public.avisos_enviados enable row level security;
alter table public.segredos enable row level security;
revoke all on public.registros, public.aparelhos, public.avisos_enviados, public.segredos from anon, authenticated;
grant select on public.registros to authenticated;
grant select, delete on public.aparelhos to authenticated;
grant select on public.registros to service_role;
grant select, delete on public.aparelhos to service_role;
grant select, insert, delete on public.avisos_enviados to service_role;
grant select, insert on public.segredos to service_role;

drop policy if exists "le os seus" on public.registros;
create policy "le os seus" on public.registros for select to authenticated using (user_id = (select auth.uid()));
drop policy if exists "ve os seus" on public.aparelhos;
create policy "ve os seus" on public.aparelhos for select to authenticated using (user_id = (select auth.uid()));
drop policy if exists "apaga os seus" on public.aparelhos;
create policy "apaga os seus" on public.aparelhos for delete to authenticated using (user_id = (select auth.uid()));

-- Junta b em a, campo por campo. Um valor null apaga o campo.
create or replace function public.juntar(a jsonb, b jsonb) returns jsonb language plpgsql immutable set search_path = '' as $$
declare k text; v jsonb; r jsonb := case when jsonb_typeof(a) = 'object' then a else '{}'::jsonb end;
begin
  for k, v in select * from jsonb_each(b) loop
    if jsonb_typeof(v) = 'null' then r := r - k;
    elsif jsonb_typeof(v) = 'object' then r := jsonb_set(r, array[k], public.juntar(r -> k, v));
    else r := jsonb_set(r, array[k], v);
    end if;
  end loop;
  return r;
end $$;

-- O app manda só o que mudou. Assim celular e notebook não apagam um a marcação do outro.
create or replace function public.gravar(p_id text, p_patch jsonb) returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'login' using errcode = '42501'; end if;
  if jsonb_typeof(p_patch) is distinct from 'object' or octet_length(p_patch::text) > 65536 then raise exception 'formato' using errcode = '22023'; end if;
  insert into public.registros as r (user_id, id, dados) values (auth.uid(), p_id, public.juntar('{}', p_patch))
  on conflict (user_id, id) do update set dados = public.juntar(r.dados, p_patch);
end $$;

-- O mesmo aparelho pode trocar de conta: o aviso vai para quem ligou por último.
create or replace function public.ligar_aparelho(p_endpoint text, p_dados jsonb) returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'login' using errcode = '42501'; end if;
  insert into public.aparelhos (endpoint, user_id, dados) values (p_endpoint, auth.uid(), p_dados)
  on conflict (endpoint) do update set user_id = excluded.user_id, dados = excluded.dados;
end $$;

revoke all on function public.juntar(jsonb, jsonb), public.gravar(text, jsonb), public.ligar_aparelho(text, jsonb) from public, anon, authenticated;
grant execute on function public.gravar(text, jsonb), public.ligar_aparelho(text, jsonb) to authenticated;
