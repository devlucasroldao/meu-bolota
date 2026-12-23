// Em /conheca a apresentação abre sempre. Na entrada, quem já entrou, quem abriu pelo ícone e quem veio de um link de e-mail vai direto para o app. O resto conhece o Bolota.
(()=>{const l=location;let dentro=false;try{dentro=Object.keys(localStorage).some(k=>/^sb-.*-auth-token$/.test(k))}catch{}
const icone=matchMedia('(display-mode:standalone)').matches||navigator.standalone===true,email=/[?#&](access_token|error|error_code|code)=/.test(l.search+l.hash);
if(email||l.pathname!=='/conheca'&&(icone||dentro&&!/[?&]ver\b/.test(l.search)))l.replace('/app'+l.search+l.hash)})();
