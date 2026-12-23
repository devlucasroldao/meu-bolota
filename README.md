# Meu Bolota

Cuidado diário com alimentação, treino e sono, com um mascote que faz drama se você esquecer. Funciona no iPhone e no notebook.

- `site/`: o app, sem etapa de build. A Vercel publica esta pasta.
- `supabase/functions/avisos/`: manda os avisos. Tem uma cópia da lógica de `site/logica.js`; se mudar uma, mude a outra e publique a função no Supabase.
- `supabase/suporte.sql`: tabelas e regras das mensagens de suporte. Coloque sua conta em `donos` para ler e responder.
- `testes/logica.mjs`: rode com `node testes/logica.mjs`.

Ao mudar arquivos do site, aumente o número em `C` no `site/sw.js`.
