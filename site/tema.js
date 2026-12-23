window.tema=t=>{const r=document.documentElement;if(t==='claro'||t==='escuro')r.dataset.tema=t;else delete r.dataset.tema;const e=t==='escuro'||t!=='claro'&&matchMedia('(prefers-color-scheme:dark)').matches;document.querySelector('meta[name=theme-color]').content=e?'#262b28':'#f7f3e6'};
try{tema(localStorage.getItem('tema'))}catch{tema()}
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>{try{tema(localStorage.getItem('tema'))}catch{}});
