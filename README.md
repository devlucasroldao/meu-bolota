# Meu dia

App de rotina: sono, treino, comida, esportes e avisos. Funciona no iPhone e no notebook.

- `site/`: o app, sem etapa de build. A Vercel publica esta pasta.
- `supabase/functions/avisos/`: manda os avisos. Usa `site/logica.js` já publicado; se mudar a lógica dos avisos, publique o site e depois a função.
- `testes/logica.mjs`: rode com `node testes/logica.mjs`.

Ao mudar arquivos do site, aumente o número em `C` no `site/sw.js`.
