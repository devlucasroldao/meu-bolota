-- Chama a função "avisos" a cada minuto. Rode depois de publicar a função.
-- Troque SEU_PROJETO pelo código do seu projeto Supabase.
create extension if not exists pg_cron;
create extension if not exists pg_net;

-- senha aleatória que só o banco e a função conhecem
insert into public.segredos (nome, valor) values ('cron', gen_random_uuid()::text || gen_random_uuid()::text) on conflict (nome) do nothing;

select cron.schedule('avisos', '* * * * *', $$
  select net.http_post(
    url := 'https://SEU_PROJETO.supabase.co/functions/v1/avisos',
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-cron', (select valor from public.segredos where nome = 'cron')),
    body := '{"acao":"rodar"}'::jsonb)
$$);
-- limpa o histórico de avisos antigos toda madrugada
select cron.schedule('limpa-avisos', '17 4 * * *', $$ delete from public.avisos_enviados where dia < to_char(now() - interval '7 days', 'YYYY-MM-DD') $$);
