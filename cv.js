/* Barra da codevem que aparece no topo de cada demo */
{
  const inFrame = window.self !== window.top && new URLSearchParams(location.search).has('preview');
  if (inFrame) document.documentElement.classList.add('pv');
  if (inFrame && new URLSearchParams(location.search).get('preview') === 'phone') document.documentElement.classList.add('pvp');
  if (!inFrame) {
    const s = document.createElement('style');
    s.textContent = `.cvbar{position:sticky;top:0;z-index:999;display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap;padding:8px 16px;background:#0F1729;color:#F3F5FA;font:500 14px/1.3 Inter,system-ui,sans-serif}
.cvbar a{color:#C6F24E;text-decoration:none;font-weight:600;display:inline-flex;align-items:center;gap:8px;min-height:32px}
.cvbar a:hover{text-decoration:underline}.cvbar svg{flex:none}.cvbar span{opacity:.75}`;
    document.head.appendChild(s);
    const b = document.createElement('div');
    b.className = 'cvbar';
    b.innerHTML = `<a href="index.html#projetos"><svg width="22" height="22" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#2F5BFF"/><g transform="translate(12,12) scale(.625)"><path d="M15 14 L32 29 L49 14" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 31 L32 46 L49 31" fill="none" stroke="#C6F24E" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g></svg>← Voltar ao portfólio codevem</a><span>Projeto demonstrativo · dados fictícios · tudo aqui é clicável</span>`;
    document.body.prepend(b);
  }
}
