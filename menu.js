/* Tecnogen Apps · menú lateral compartido
   TECNOGEN GANADERA S.A. · Criadores de Genética Bovina por Excelencia · Asunción, Paraguay

   Uso en cualquier app (una línea, antes de </body>):
   <script src="https://tecnogen-apps.pages.dev/menu.js" data-actual="Registro de Rodeo"></script>

   - Lee la lista de apps de apps.js (el mismo archivo del portal).
   - Cada enlace se abre en una pestaña nueva.
   - No guarda ni muestra datos de usuarios. */
(function () {
  if (window.__tgMenu) return; window.__tgMenu = true;
  var me = document.currentScript;
  var base = me ? new URL('.', me.src).href : 'https://tecnogen-apps.pages.dev/';
  var actual = (me && me.getAttribute('data-actual')) || '';
  var lado = (me && me.getAttribute('data-lado')) === 'derecha' ? 'right' : 'left';

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var COL = { 'd-ms': '#1d5a96', 'd-ro': '#2f4a2c', 'd-ad': '#4a5866' };

  function construir(apps) {
    var host = document.createElement('div');
    host.id = 'tg-menu';
    document.body.appendChild(host);
    var r = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
    var items = apps.map(function (a) {
      var aqui = actual && a.name === actual;
      var c = COL[a.cls] || COL['d-ad'];
      var der = aqui ? '<span class="aqui">Estás acá</span>'
        : a.url ? '<span class="ir">Abrir ↗</span>' : '<span class="prox">Próximamente</span>';
      var inner = '<span class="ico" style="background:' + c + '">' + esc(a.name.charAt(0)) + '</span>' +
        '<span class="nm">' + esc(a.name) + '</span>' + der;
      return (a.url && !aqui)
        ? '<a class="it" href="' + esc(a.url) + '" target="_blank" rel="noopener">' + inner + '</a>'
        : '<div class="it' + (aqui ? ' on' : ' off') + '">' + inner + '</div>';
    }).join('');

    r.innerHTML =
      '<style>' +
      ':host{all:initial}' +
      '*{box-sizing:border-box;font-family:Barlow,system-ui,sans-serif}' +
      '.btn{position:fixed;' + lado + ':14px;bottom:14px;z-index:2147483000;width:48px;height:48px;border-radius:50%;border:2px solid #c9a227;background:#123a63;color:#fff;cursor:pointer;display:grid;place-items:center;box-shadow:0 6px 18px rgba(0,0,0,.3)}' +
      '.btn:focus-visible{outline:3px solid #c9a227;outline-offset:2px}' +
      '.btn svg{width:22px;height:22px}' +
      '.vel{position:fixed;inset:0;background:rgba(10,20,32,.45);z-index:2147483001;opacity:0;pointer-events:none;transition:opacity .2s}' +
      '.pan{position:fixed;top:0;bottom:0;' + lado + ':0;width:min(300px,86vw);background:#fff;color:#14202c;z-index:2147483002;transform:translateX(' + (lado === 'left' ? '-105%' : '105%') + ');transition:transform .22s ease;display:flex;flex-direction:column;box-shadow:0 0 30px rgba(0,0,0,.3)}' +
      '.open .vel{opacity:1;pointer-events:auto}.open .pan{transform:none}' +
      '.hd{background:#123a63;color:#fff;border-bottom:4px solid #c9a227;padding:16px 16px 14px;display:flex;align-items:center;gap:10px}' +
      '.hd b{font:700 22px/1 "Barlow Condensed",system-ui,sans-serif;letter-spacing:.04em}.hd small{display:block;font-size:12px;opacity:.8;margin-top:3px}' +
      '.x{margin-left:auto;background:none;border:0;color:#fff;font-size:26px;width:44px;height:44px;cursor:pointer;border-radius:8px}' +
      '.x:focus-visible{outline:3px solid #c9a227}' +
      '.ls{padding:10px;display:flex;flex-direction:column;gap:6px;overflow:auto;flex:1}' +
      '.it{display:flex;align-items:center;gap:12px;padding:10px 12px;min-height:56px;border-radius:12px;text-decoration:none;color:inherit;border:1px solid #e3e8ee}' +
      'a.it:hover,a.it:focus-visible{background:#eef3f8;outline:none;border-color:#c8d3de}' +
      '.it.on{background:#fbf6e6;border-color:#e7d38f}.it.off{opacity:.6}' +
      '.ico{width:34px;height:34px;border-radius:9px;color:#fff;display:grid;place-items:center;font-weight:700;flex:none}' +
      '.nm{font-weight:600;font-size:16px;flex:1}' +
      '.ir{font-size:13px;color:#1d5a96;font-weight:600;white-space:nowrap}.aqui{font-size:12px;color:#8a6d00;font-weight:600;white-space:nowrap}.prox{font-size:12px;color:#6b7785;white-space:nowrap}' +
      '.ft{padding:12px 16px;border-top:1px solid #e3e8ee;font-size:12px;color:#6b7785;line-height:1.4}' +
      '.ft a{color:#1d5a96;font-weight:600;text-decoration:none;display:inline-block;margin-bottom:6px;font-size:14px}' +
      '@media (prefers-reduced-motion:reduce){.pan,.vel{transition:none}}' +
      '</style>' +
      '<button class="btn" aria-label="Abrir menú de apps Tecnogen" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>' +
      '<div class="vel"></div>' +
      '<nav class="pan" aria-label="Apps Tecnogen" aria-hidden="true">' +
      '<div class="hd"><div><b>TECNOGEN</b><small>Apps · Ganadera S.A.</small></div><button class="x" aria-label="Cerrar menú">×</button></div>' +
      '<div class="ls">' + items + '</div>' +
      '<div class="ft"><a href="' + esc(base) + '" target="_blank" rel="noopener">Ver todas en el portal ↗</a><br>Cada app se abre en una pestaña nueva y pide su propio inicio de sesión.</div>' +
      '</nav>';

    var cont = document.createElement('div');
    while (r.firstChild) cont.appendChild(r.firstChild);
    r.appendChild(cont);
    var btn = r.querySelector('.btn'), pan = r.querySelector('.pan');
    function abrir(v) {
      cont.classList.toggle('open', v);
      btn.setAttribute('aria-expanded', v); pan.setAttribute('aria-hidden', !v);
      if (v) r.querySelector('.x').focus(); else btn.focus();
    }
    btn.addEventListener('click', function () { abrir(true); });
    r.querySelector('.x').addEventListener('click', function () { abrir(false); });
    r.querySelector('.vel').addEventListener('click', function () { abrir(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && cont.classList.contains('open')) abrir(false); });
    window.TGMenu = { abrir: function () { abrir(true); }, cerrar: function () { abrir(false); } };
  }

  function iniciar() {
    if (window.TG_APPS) return construir(window.TG_APPS);
    var s = document.createElement('script');
    var d = new Date(); s.src = base + 'apps.js?d=' + d.getFullYear() + (d.getMonth() + 1) + d.getDate();
    s.onload = function () { construir(window.TG_APPS || []); };
    s.onerror = function () { construir([]); };
    document.head.appendChild(s);
  }
  if (document.body) iniciar(); else document.addEventListener('DOMContentLoaded', iniciar);
})();
