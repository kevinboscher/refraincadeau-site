/* Refrain Cadeau : bandeau de consentement + pixel Meta. Rien n'est chargé chez Meta tant que le visiteur n'a pas cliqué « Accepter ». */
(function () {
  var PIXEL_ID = '1419830411223943';
  var KEY = 'rc_consent';            // 'oui' | 'non', conservé 6 mois
  var SIX_MONTHS = 183 * 864e5;
  var OFF = Date.now() < Date.parse('2026-12-13T23:59:00+01:00') ? 5 : 0; // offre de Noël
  var PRICES = { essentielle: 29 - OFF, duo: 39 - OFF, emotion: 49 - OFF };
  var LINKS = { aFa28tc7u0ka7CifWFgfu00: 'essentielle', gfu01: 'duo', gfu02: 'emotion' };

  function read() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (v && Date.now() - v.t < SIX_MONTHS) return v.c;
    } catch (e) {}
    return null;
  }
  function save(c) { try { localStorage.setItem(KEY, JSON.stringify({ c: c, t: Date.now() })); } catch (e) {} }

  function formule(href) {
    for (var k in LINKS) if (href.indexOf(k) > -1) return LINKS[k];
    return null;
  }

  function loadPixel() {
    if (window.fbq) return;
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s) }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', PIXEL_ID);
    fbq('track', 'PageView');
    // Achat : uniquement sur merci.html, et seulement si le visiteur vient de cliquer sur un bouton d'achat.
    if (/merci\.html$/.test(location.pathname)) {
      var f = new URLSearchParams(location.search).get('f');
      var started = null;
      try { started = sessionStorage.getItem('rc_co'); sessionStorage.removeItem('rc_co'); } catch (e) {}
      if (started && PRICES[f]) fbq('track', 'Purchase', { value: PRICES[f], currency: 'EUR', content_name: f });
    }
  }

  // Clic sur un bouton d'achat : on note le départ vers Stripe (stockage local, sans Meta),
  // et on envoie InitiateCheckout seulement si le visiteur a accepté.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="buy.stripe.com"]');
    if (!a) return;
    var f = formule(a.href);
    try { sessionStorage.setItem('rc_co', f || '1'); } catch (err) {}
    if (window.fbq) fbq('track', 'InitiateCheckout', f ? { value: PRICES[f], currency: 'EUR', content_name: f } : {});
  }, true);

  function banner() {
    if (document.getElementById('rc-cookies')) return;
    var d = document.createElement('div');
    d.id = 'rc-cookies';
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-label', 'Cookies');
    d.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;max-width:560px;margin:0 auto;background:#fff;border:1px solid #eadfce;border-radius:14px;box-shadow:0 8px 30px rgba(0,0,0,.18);padding:16px 18px;font:15px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#1d1d1f';
    var b = 'flex:1;padding:11px 10px;border-radius:10px;border:1px solid #1f4d3a;font:inherit;font-weight:600;cursor:pointer;';
    d.innerHTML = '<p style="margin:0 0 12px">Nous aimerions mesurer l\'efficacité de nos publicités avec un cookie de Meta (Facebook, Instagram). Il n\'est déposé que si vous acceptez. <a href="confidentialite.html" style="color:#b3261e">En savoir plus</a></p>' +
      '<div style="display:flex;gap:10px"><button type="button" data-c="non" style="' + b + 'background:#fff;color:#1f4d3a">Refuser</button><button type="button" data-c="oui" style="' + b + 'background:#1f4d3a;color:#fff">Accepter</button></div>';
    d.addEventListener('click', function (e) {
      var c = e.target.getAttribute && e.target.getAttribute('data-c');
      if (!c) return;
      save(c); d.remove();
      if (c === 'oui') loadPixel();
    });
    document.body.appendChild(d);
  }

  // Lien « Gérer les cookies » du pied de page : <a href="#" data-cookies>Gérer les cookies</a>
  document.addEventListener('click', function (e) {
    if (e.target.matches && e.target.matches('[data-cookies]')) { e.preventDefault(); banner(); }
  });

  var c = read();
  if (c === 'oui') loadPixel();
  else if (c === null) banner();
})();
