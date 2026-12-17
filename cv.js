/* Barra da codevem no topo de cada demo + acabamento comum */
{
  const qs = new URLSearchParams(location.search);
  const inFrame = window.self !== window.top && qs.has('preview');
  const root = document.documentElement;
  if (inFrame) root.classList.add('pv');
  if (inFrame && qs.get('preview') === 'phone') root.classList.add('pvp');
  const ids = {'agenda.html':'barbearia','marmita.html':'marmitaria','gestor.html':'comercio','orcamento.html':'prestador','catalogo.html':'loja','atendimento.html':'clinica'};
  const page = location.pathname.split('/').pop() || '';
  const s = document.createElement('style');
  s.textContent = `body{-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
button:not(:disabled):active{transform:scale(.97)}button{transition-property:background-color,color,border-color,box-shadow,transform;transition-duration:.15s}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
.cvbar{position:sticky;top:0;z-index:999;display:flex;gap:16px;align-items:center;justify-content:space-between;padding:0 clamp(12px,3vw,24px);height:44px;background:#F3F5FA;color:#0F1729;border-bottom:1px solid #D9DFEC;font:500 13.5px/1.3 Inter,system-ui,sans-serif}
.cvbar a{color:#0F1729;text-decoration:none;font-weight:600;display:inline-flex;align-items:center;gap:8px;min-height:44px;white-space:nowrap}
.cvbar a:hover b{text-decoration:underline}.cvbar a b{font-weight:600;color:#2F5BFF}
.cvbar svg{flex:none}.cvbar span{color:#55607A;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.cvbar a:focus-visible{outline:3px solid #2F5BFF;outline-offset:2px;border-radius:6px}
@media (max-width:560px){.cvbar span{display:none}}`;
  document.head.appendChild(s);
  if (!inFrame) {
    const b = document.createElement('div');
    b.className = 'cvbar';
    b.innerHTML = `<a href="index.html${ids[page] ? '#' + ids[page] : ''}"><svg width="22" height="22" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#2F5BFF"/><g transform="translate(12,12) scale(.625)"><path d="M15 14 L32 29 L49 14" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 31 L32 46 L49 31" fill="none" stroke="#C6F24E" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g></svg>Voltar para a <b>codevem</b></a><span>Projeto demonstrativo com dados fictícios. Pode clicar em tudo.</span>`;
    document.body.prepend(b);
  }
}
