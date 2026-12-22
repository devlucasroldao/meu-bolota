import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2.49.4";
import * as L from "https://meu-dia-lucas-rld.vercel.app/logica.js";
const url = Deno.env.get("SUPABASE_URL")!;
const chave = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? Object.values(JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") ?? "{}"))[0] as string;
const db = createClient(url, chave, { auth: { persistSession: false } });
const H = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization,apikey,content-type,x-client-info", "Content-Type": "application/json" };
const ok = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: H });
async function segredo(nome: string) {
  const { data, error } = await db.from("segredos").select("valor").eq("nome", nome).maybeSingle();
  if (error) throw error;
  return data?.valor as string | undefined;
}
async function vapid() {
  let v = await segredo("vapid");
  if (!v) {
    await db.from("segredos").upsert({ nome: "vapid", valor: JSON.stringify(webpush.generateVAPIDKeys()) }, { onConflict: "nome", ignoreDuplicates: true });
    v = await segredo("vapid");
  }
  return JSON.parse(v!);
}
async function manda(aps: any[], aviso: unknown, v: any) {
  let n = 0;
  for (const a of aps) {
    try {
      const r = webpush.generateRequestDetails(a.dados, JSON.stringify(aviso), { TTL: 900, urgency: "high", vapidDetails: { subject: "https://meu-dia-lucas-rld.vercel.app", publicKey: v.publicKey, privateKey: v.privateKey } } as any);
      const x = await fetch(a.endpoint, { method: "POST", headers: r.headers as any, body: r.body as any, redirect: "error" });
      if (x.ok) n++;
      else { console.log("push", x.status, await x.text()); if (x.status === 404 || x.status === 410) await db.from("aparelhos").delete().eq("endpoint", a.endpoint); }
    } catch (e) { console.log("push", String(e)); }
  }
  return n;
}
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: H });
  try {
    const { acao } = await req.json();
    if (acao === "chave") return ok({ chave: (await vapid()).publicKey });
    if (acao === "teste") {
      const { data: { user } } = await db.auth.getUser((req.headers.get("authorization") ?? "").replace("Bearer ", ""));
      if (!user) return ok({ erro: "login" }, 401);
      const { data } = await db.from("aparelhos").select("endpoint,dados").eq("user_id", user.id);
      return ok({ enviados: await manda(data ?? [], { tipo: "teste", titulo: "Meu dia", corpo: "Os avisos estão funcionando." }, await vapid()) });
    }
    if (acao === "rodar") {
      const s = await segredo("cron");
      if (!s || req.headers.get("x-cron") !== s) return ok({ erro: "negado" }, 401);
      const { data: aps, error } = await db.from("aparelhos").select("endpoint,user_id,dados").limit(1000);
      if (error) throw error;
      const v = await vapid(), agora = new Date(), desde = new Date(+agora - 30 * 864e5).toISOString().slice(0, 10);
      let n = 0;
      for (const id of new Set(aps.map((a) => a.user_id))) {
        const { data } = await db.from("registros").select("id,dados").eq("user_id", id).gte("id", desde);
        const days = Object.fromEntries((data ?? []).map((x) => [x.id, x.dados])), cfg = days.config ?? { modo: "ferias" };
        delete days.config;
        let local: Date;
        try { local = new Date(agora.toLocaleString("sv-SE", { timeZone: cfg.fuso ?? "America/Sao_Paulo" }).replace(" ", "T")); } catch { continue; }
        for (const a of L.avisos(days, cfg, local)) {
          const { error: ja } = await db.from("avisos_enviados").insert({ user_id: id, dia: a.dia, tipo: a.tipo });
          if (!ja) n += await manda(aps.filter((x) => x.user_id === id), a, v);
        }
      }
      return ok({ enviados: n });
    }
    return ok({ erro: "ação" }, 400);
  } catch (e) { console.log(String((e as any)?.message ?? e)); return ok({ erro: "falhou" }, 500); }
});
