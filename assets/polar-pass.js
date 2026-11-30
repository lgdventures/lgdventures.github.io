/* Polar checkout helpers (T-216, live since 2026-11-30). First-party: no cookie, no storage, no third-party script.
   1) Copies valid ?utm_source/utm_medium/utm_campaign from this page onto buy.polar.sh links (Polar keeps them on
      the checkout), ?aff= as reference_id=aff_<code>, and the page language as locale= (es, pt-BR).
   2) After a Polar purchase (success URL ?checkout=polar) shows a thank-you card that points to the customer portal,
      where Polar shows the license key. */
(function () {
  var PORTAL = 'https://polar.sh/lgd-ventures/portal';
  var q; try { q = new URLSearchParams(location.search); } catch (e) { return; }
  var lang = (document.documentElement.lang || 'en').toLowerCase();
  var L = /^es/.test(lang) ? 'es' : /^pt/.test(lang) ? 'pt' : 'en';
  var set = [];
  var aff = q.get('aff'); if (aff && /^[A-Za-z0-9_-]{1,64}$/.test(aff)) set.push(['reference_id', 'aff_' + aff]);
  ['utm_source', 'utm_medium', 'utm_campaign'].forEach(function (k) { var v = q.get(k); if (v && /^[A-Za-z0-9._~ -]{1,100}$/.test(v)) set.push([k, v]); });
  if (L === 'es') set.push(['locale', 'es']); else if (L === 'pt') set.push(['locale', 'pt-BR']);
  function tag(a) {
    try {
      var u = new URL(a.href, location.href);
      if (u.hostname !== 'buy.polar.sh') return;
      var changed = false;
      set.forEach(function (p) { if (u.searchParams.get(p[0]) !== p[1]) { u.searchParams.set(p[0], p[1]); changed = true; } });
      if (changed) a.href = u.toString();
    } catch (e) {}
  }
  if (set.length) {
    document.querySelectorAll('a[href]').forEach(tag);
    document.addEventListener('click', function (ev) { var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null; if (a) tag(a); }, true);
  }
  if (q.get('checkout') !== 'polar') return;
  var T = {
    en: { h: 'Thanks for your purchase!', p: 'Your license key is in your Polar customer portal. Sign in with your purchase email, copy the key and paste it in the extension under Pro.', b: 'Open customer portal', x: 'Close' },
    es: { h: 'Gracias por tu compra', p: 'Tu clave de licencia está en tu portal de cliente de Polar. Entrá con el email de la compra, copiá la clave y pegala en la extensión, en Pro.', b: 'Abrir portal de cliente', x: 'Cerrar' },
    pt: { h: 'Obrigado pela compra!', p: 'Sua chave de licença fica no seu portal do cliente da Polar. Entre com o e-mail da compra, copie a chave e cole na extensão, em Pro.', b: 'Abrir portal do cliente', x: 'Fechar' }
  }[L];
  var css = '.pp-thanks{position:fixed;z-index:1000;left:50%;bottom:24px;transform:translateX(-50%);width:min(520px,calc(100% - 32px));box-sizing:border-box;background:var(--surface,#fff);color:var(--text,#0b0b14);border:1px solid var(--border-strong,rgba(16,16,40,.16));border-radius:var(--radius,16px);box-shadow:var(--shadow-lg,0 24px 64px -16px rgba(40,30,120,.22));padding:20px 20px 18px;font:15px/1.55 var(--font,system-ui);animation:pp-in .2s var(--ease,ease)}'
    + '.pp-thanks h2{margin:0 36px 6px 0;font-size:17px;font-weight:650;letter-spacing:-.01em}.pp-thanks p{margin:0 0 14px;color:var(--text-2,#3c3c4e)}'
    + '.pp-thanks .pp-go{display:inline-flex;align-items:center;gap:8px;min-height:40px;padding:0 16px;border-radius:999px;background:var(--accent,#4f46e5);color:var(--on-accent,#fff);font-weight:600;text-decoration:none;transition:filter .16s var(--ease,ease),transform .16s var(--ease,ease)}'
    + '.pp-thanks .pp-go:hover{filter:brightness(1.08)}.pp-thanks .pp-go:active{transform:translateY(1px)}.pp-thanks .pp-go:focus-visible,.pp-thanks .pp-x:focus-visible{outline:2px solid var(--accent,#4f46e5);outline-offset:2px}'
    + '.pp-thanks .pp-x{position:absolute;top:12px;right:12px;width:32px;height:32px;display:grid;place-items:center;border:0;border-radius:999px;background:transparent;color:var(--muted,#5d5d70);cursor:pointer;transition:background .16s var(--ease,ease)}.pp-thanks .pp-x:hover{background:var(--accent-soft,rgba(79,70,229,.09))}'
    + '@keyframes pp-in{from{opacity:0;transform:translate(-50%,8px)}to{opacity:1;transform:translate(-50%,0)}}@media (prefers-reduced-motion:reduce){.pp-thanks{animation:none}.pp-thanks .pp-go,.pp-thanks .pp-x{transition:none}}';
  function show() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var box = document.createElement('div'); box.className = 'pp-thanks'; box.setAttribute('role', 'status'); box.setAttribute('aria-live', 'polite');
    var h = document.createElement('h2'); h.textContent = T.h;
    var p = document.createElement('p'); p.textContent = T.p;
    var a = document.createElement('a'); a.className = 'pp-go'; a.href = PORTAL; a.rel = 'noopener'; a.target = '_blank'; a.textContent = T.b;
    var x = document.createElement('button'); x.type = 'button'; x.className = 'pp-x'; x.setAttribute('aria-label', T.x);
    x.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
    x.onclick = function () { box.remove(); };
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') box.remove(); });
    box.append(x, h, p, a); document.body.appendChild(box); a.focus({ preventScroll: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show); else show();
})();
