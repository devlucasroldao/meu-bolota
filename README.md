<div align="center">

<img src="docs/bolota.gif" alt="O Bolota mudando de cara: feliz, com fome, preocupado, dramático, treinando, suado, de óculos, congelado, rindo e dormindo" width="620">

# Meu Bolota

**Comida, treino e sono, com um mascote que faz drama se você esquecer.**

De graça, em português, no celular e no computador.

[**Conhecer o Bolota**](https://meubolota.vercel.app/conheca) · [Entrar no app](https://meubolota.vercel.app/app) · [Mandar uma ideia](../../issues) · [Rodar o seu](#rodar-o-seu)

</div>

> **Versão 2.** O Bolota foi redesenhado do zero: corpo de gominha, traço tremido, cor que muda com o humor e mais de 30 caras. A [primeira versão](#primeira-versão) está guardada aqui embaixo.
>
> Projeto aberto e em construção. Funciona hoje, muda toda semana, e aceita ajuda.

<img src="docs/telas.webp" alt="Quatro telas do app: um dia difícil, o treino marcado, a semana e os chapéus">

## Experimente antes de criar conta

Na [página de apresentação](https://meubolota.vercel.app/conheca) o celular tem o app de verdade, com dados de mentira. O Bolota acompanha você pela página, trocando de cara e de chapéu.

<a href="https://meubolota.vercel.app/conheca"><img src="docs/pagina.webp" alt="Página de apresentação: a frase Você esquece de comer, ele faz drama, e um celular de teste com o Bolota reagindo ao dia" width="720"></a>

## O que ele faz

- **Mostra o próximo passo.** Comer, treinar ou dormir, com a hora. Fez, tocou, acabou.
- **Perdoa.** Marcou errado? Desfaz. Esqueceu ontem? Marca hoje.
- **Conta como foi cada dia.** A cara do Bolota muda conforme você dormiu, comeu e treinou. Falta de anotação não vira nota ruim.
- **Vive o dia com você.** Acordou tarde e pulou o lanche? Ele entra em crise. Treinou? Sua junto. Sumiu por uns dias? Congela, e você quebra o gelo no toque.
- **Chama na hora certa.** Avisos no celular, inclusive no iPhone, depois de instalar o app na Tela de Início.
- **Conversa com a sua IA.** Gera um resumo para você colar no ChatGPT, Claude ou Gemini, e aceita de volta um plano pronto.
- **Mostra qualquer dia de novo.** Toque no calendário para ver o resumo, copiar ou repetir a comida que deu certo.
- **Troca de visual.** Tem vocalista de forró. Tem pato. Tem miojo na cabeça. Não tem motivo.

O Bolota não substitui médico, nutricionista ou educador físico.

## Como é feito

JavaScript puro, sem framework e sem etapa de build. O que está em `site/` é o que vai para o ar.

| Parte | Onde fica |
| --- | --- |
| Página de apresentação | `site/index.html`, `site/inicio.js`, `site/inicio.css` |
| Quem vai para a apresentação e quem vai direto para o app | `site/porta.js` |
| O app de teste dentro da apresentação, sem servidor e sem salvar nada | `site/demo.html`, `site/demo.js` |
| Telas e ações do app | `site/app.html`, `site/app.js` |
| Regras do dia, treino e avisos | `site/logica.js` |
| O mascote: caras, cores e chapéus, desenhados por código | `site/mascote.js` |
| Ícones e falas do Bolota | `site/bicho.js` |
| Funcionar sem internet | `site/sw.js` |
| Banco, contas e permissões | `supabase/*.sql` |
| Envio dos avisos | `supabase/functions/avisos/` |

Cada pessoa só lê os próprios dados, e quem garante isso é o banco (RLS), não a tela. A chave em `site/config.js` é pública de propósito.

## Rodar o seu

1. Crie um projeto grátis no [Supabase](https://supabase.com).
2. No SQL Editor, rode `supabase/esquema.sql`, depois `supabase/suporte.sql` e `supabase/painel.sql`.
3. Coloque o endereço e a chave pública do projeto em `site/config.js`, e troque o endereço do Supabase em `site/vercel.json`.
4. Troque `meubolota.vercel.app` pelo seu endereço em `site/index.html`.
5. Abra a pasta: `npx serve site`

Para outras pessoas criarem conta, configure um servidor de e-mail (SMTP) no Supabase. O que vem de fábrica só entrega para quem faz parte do projeto.

Para ter os avisos também:

1. Publique a função: `supabase functions deploy avisos --no-verify-jwt`. Ela confere sozinha quem está chamando.
2. Troque `SEU_PROJETO` em `supabase/agenda.sql` e rode no SQL Editor.

Para ver a **Área do criador** (mensagens de suporte e contagens de uso), coloque o id da sua conta na tabela `donos`. Quem confere isso é o banco.

## Ajudar

Ideia, erro ou chapéu novo: [abra uma issue](../../issues) ou mande pelo próprio app, em **Sobre e suporte**.

Para mexer no código:

- Rode `node testes/logica.mjs` antes de enviar.
- Mudou algo em `site/`? Aumente o número em `C`, no `site/sw.js`, para todo mundo receber a versão nova.
- `supabase/functions/avisos/index.ts` tem uma cópia das regras de `site/logica.js`. Mudou uma, mude a outra.
- Texto do app é curto e em português simples.
- As falas dos avisos ficam em `FALAS`, no `site/logica.js`. Elas dizem o que fazer, com humor e sem bronca. Cara nova em aviso precisa de um PNG em `site/caras/`.

## Primeira versão

Foi assim que o Bolota nasceu: contorno grosso, cor lisa e rabinho.

<img src="docs/v1/bolota.gif" alt="O Bolota da primeira versão, com contorno preto, mudando de cara e de chapéu" width="420">

<details>
<summary>Telas da primeira versão</summary>

<img src="docs/v1/telas.webp" alt="Quatro telas da primeira versão: o dia de hoje, anotar o sono, a semana e o plano">

</details>

O código completo está no ramo [`primeira-versao`](../../tree/primeira-versao). Para voltar no tempo: `git checkout primeira-versao`.

## Quem fez

Criado por [Lucas Roldão](https://devlucasroldao.vercel.app/). Código sob a [licença MIT](LICENSE). A fonte tem licença própria, em `site/fonte-licenca.txt`. Os logos do ChatGPT, do Claude e do Gemini pertencem às suas empresas, só identificam os links e não entram na licença MIT.

---

**In English:** Meu Bolota is a free, open source daily tracker for meals, workouts and sleep, starring a very dramatic mascot. Vanilla JavaScript PWA with Supabase. The app is in Brazilian Portuguese.
