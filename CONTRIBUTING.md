# Como ajudar o Bolota

Obrigado por aparecer. Ideia e relato de problema já ajudam muito: [abra uma issue](../../issues/new/choose) ou mande pelo próprio app, em **Sobre e suporte**.

## Mexer no código

1. Faça um fork e baixe o projeto.
2. Abra com `npx serve site`. A apresentação fica em `/conheca` e já tem um app de teste, sem servidor.
3. Mude o que quiser e rode `node testes/logica.mjs`.
4. Abra um pull request contando o que mudou. Se mexeu na tela, mande um print.

Para uma mudança grande, abra uma issue antes. Assim ninguém trabalha à toa.

> O `site/config.js` aponta para o banco do app no ar. Para testar contas e avisos, [rode o seu](README.md#rodar-o-seu).

## Combinados

- JavaScript puro, sem framework e sem etapa de build.
- Mudou algo em `site/`? Aumente o número em `C`, no `site/sw.js`, para todo mundo receber a versão nova.
- `supabase/functions/avisos/index.ts` tem uma cópia das regras de `site/logica.js`. Mudou uma, mude a outra.
- Texto do app é curto e em português simples.

## Cara, visual ou frase nova

- As caras e os visuais são desenhados em `site/mascote.js`.
- As frases dos avisos ficam em `FALAS`, no `site/logica.js`. Elas dizem o que fazer, com humor e sem bronca.
- Cara nova em aviso precisa de um PNG em `site/caras/`.
- Personagem precisa ser original. Nada de copiar desenho, marca ou pessoa conhecida.
