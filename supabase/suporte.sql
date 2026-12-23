-- Conversa de suporte: quem usa escreve, quem cuida do app lê e responde.
create table if not exists public.donos (user_id uuid primary key references auth.users(id) on delete cascade);
create table if not exists public.mensagens (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  nome text not null default '' check (char_length(nome) <= 24),
  tipo text not null check (tipo in ('ideia','chapeu','erro','outro')),
  texto text not null check (char_length(texto) between 3 and 1000),
  criada timestamptz not null default now(),
  resposta text check (char_length(resposta) between 1 and 1000),
  avisada boolean not null default false,
  resposta_avisada boolean not null default false
);
create index if not exists mensagens_user on public.mensagens (user_id, criada desc);
alter table public.donos enable row level security;
alter table public.mensagens enable row level security;
revoke all on public.donos, public.mensagens from anon, authenticated;
grant select on public.mensagens to authenticated;
grant select on public.donos to service_role;
grant select, update on public.mensagens to service_role;

create or replace function public.sou_dono() returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.donos where user_id = (select auth.uid())) $$;

create or replace function public.mandar_mensagem(p_tipo text, p_texto text, p_nome text) returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'login' using errcode = '42501'; end if;
  perform pg_advisory_xact_lock(hashtext(auth.uid()::text));
  if (select count(*) from public.mensagens where user_id = auth.uid() and criada > now() - interval '1 day') >= 5 then raise exception 'limite' using errcode = 'P0001'; end if;
  insert into public.mensagens (user_id, tipo, texto, nome) values (auth.uid(), p_tipo, trim(p_texto), left(coalesce(p_nome, ''), 24));
end $$;

create or replace function public.responder_mensagem(p_id bigint, p_texto text) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.sou_dono() then raise exception 'negado' using errcode = '42501'; end if;
  update public.mensagens set resposta = trim(p_texto), resposta_avisada = false, avisada = true where id = p_id;
end $$;

revoke all on function public.sou_dono(), public.mandar_mensagem(text, text, text), public.responder_mensagem(bigint, text) from public, anon;
grant execute on function public.sou_dono(), public.mandar_mensagem(text, text, text), public.responder_mensagem(bigint, text) to authenticated;
drop policy if exists "le as suas ou e dono" on public.mensagens;
create policy "le as suas ou e dono" on public.mensagens for select to authenticated using (user_id = (select auth.uid()) or (select public.sou_dono()));
