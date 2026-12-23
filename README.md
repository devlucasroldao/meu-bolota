<div align="center">

<img src="docs/bolota.gif" alt="O Bolota mudando de cara: feliz, com fome, bravo, treinando, de caveira, de óculos e dormindo" width="620">

# Meu Bolota

**Comida, treino e sono, com um mascote que faz drama se você esquecer.**

De graça, em português, no celular e no computador.

[**Abrir o app**](https://meubolota.vercel.app) · [Mandar uma ideia](../../issues) · [Rodar o seu](#rodar-o-seu)

</div>

> Projeto aberto e em construção. Funciona hoje, muda toda semana, e aceita ajuda.

<img src="docs/telas.webp" alt="Quatro telas do app: o dia de hoje, anotar o sono, a semana e o plano">

## O que ele faz

- **Mostra o próximo passo.** Comer, treinar ou dormir, com a hora. Fez, tocou, acabou.
- **Perdoa.** Marcou errado? Desfaz. Esqueceu ontem? Marca hoje.
- **Conta como foi cada dia.** A cara do Bolota muda conforme você dormiu, comeu e treinou. Falta de anotação não vira nota ruim.
- **Chama na hora certa.** Avisos no celular, inclusive no iPhone, depois de instalar o app na Tela de Início.
- **Conversa com a sua IA.** Gera um resumo para você colar no ChatGPT, Claude ou Gemini, e aceita de volta um plano pronto.
- **Troca de chapéu.** Tem panela. Tem pato. Não tem motivo.

O Bolota não substitui médico, nutricionista ou educador físico.

## Como é feito

JavaScript puro, sem framework e sem etapa de build. O que está em `site/` é o que vai para o ar.

| Parte | Onde fica |
| --- | --- |
| Telas e ações | `site/app.js` |
| Regras do dia, treino e avisos | `site/logica.js` |
| O mascote, os chapéus e os ícones, tudo em SVG | `site/bicho.js` |
| Funcionar sem internet | `site/sw.js` |
| Banco, contas e permissões | `supabase/*.sql` |
| Envio dos avisos | `supabase/functions/avisos/` |

Cada pessoa só lê os próprios dados, e quem garante isso é o banco (RLS), não a tela. A chave em `site/config.js` é pública de propósito.

## Rodar o seu

1. Crie um projeto grátis no [Supabase](https://supabase.com).
2. No SQL Editor, rode `supabase/esquema.sql` e depois `supabase/suporte.sql`.
3. Coloque o endereço e a chave pública do projeto em `site/config.js`, e troque o endereço do Supabase em `site/vercel.json`.
4. Abra a pasta: `npx serve site`

Para ter os avisos também:

1. Publique a função: `supabase functions deploy avisos --no-verify-jwt`. Ela confere sozinha quem está chamando.
2. Troque `SEU_PROJETO` em `supabase/agenda.sql` e rode no SQL Editor.

Para ler as mensagens de suporte dentro do app, coloque o id da sua conta na tabela `donos`.

## Ajudar

Ideia, erro ou chapéu novo: [abra uma issue](../../issues) ou mande pelo próprio app, em **Sobre e suporte**.

Para mexer no código:

- Rode `node testes/logica.mjs` antes de enviar.
- Mudou algo em `site/`? Aumente o número em `C`, no `site/sw.js`, para todo mundo receber a versão nova.
- `supabase/functions/avisos/index.ts` tem uma cópia das regras de `site/logica.js`. Mudou uma, mude a outra.
- Texto do app é curto e em português simples.

## Quem fez

Criado por [Lucas Roldão](https://devlucasroldao.vercel.app/). Código sob a [licença MIT](LICENSE). A fonte tem licença própria, em `site/fonte-licenca.txt`. Os logos do ChatGPT, do Claude e do Gemini pertencem às suas empresas, só identificam os links e não entram na licença MIT.

---

**In English:** Meu Bolota is a free, open source daily tracker for meals, workouts and sleep, starring a very dramatic mascot. Vanilla JavaScript PWA with Supabase. The app is in Brazilian Portuguese.
