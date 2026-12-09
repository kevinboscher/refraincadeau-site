/* Mesure d'audience anonyme : aucun cookie, aucun identifiant, aucune adresse IP conservée.
   Compte seulement des totaux : pages vues, clics sur un bouton de commande, choix du bandeau cookies. */
(function () {
  var B = 'https://voeuxenmusique-studio.fr/m/ref/';
  // Origine de la visite, jointe à chaque évènement : publicité Meta, autre lien, ou accès direct.
  var SRC = (/fbclid=/.test(location.search) || /FBAN|FBAV|Instagram/.test(navigator.userAgent || '')) ? 'meta' : document.referrer ? 'lien' : 'direct';
  // Annonce d'origine, si l'adresse la donne (utm_campaign), pour comparer les publicités entre elles.
  var CAMP = (function () { var m = /[?&]utm_campaign=([a-z0-9_-]{1,30})/i.exec(location.search); return m ? '&a=' + m[1].toLowerCase() : ''; })();
  function hit(e, q, leaving) {
    var u = B + e + '?' + (q ? q + '&' : '') + 's=' + SRC + CAMP;
    // Appel en image (éprouvé partout). Pour un clic qui quitte la page, fetch keepalive
    // pour que la requête parte quand même ; l'image sert de secours si fetch échoue.
    if (leaving && window.fetch) {
      try { fetch(u, { mode: 'no-cors', keepalive: true, credentials: 'omit' }).catch(function () { new Image().src = u; }); return; }
      catch (x) {}
    }
    try { new Image().src = u; } catch (y) {}
  }
  window.rcMesure = hit;
  if (/merci\.html$/.test(location.pathname)) hit('merci');
  else hit('vue', 'p=index');
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="buy.stripe.com"]');
    if (a) {
      var f = a.href.indexOf('gfu01') > -1 ? '24h' : a.href.indexOf('gfu02') > -1 ? 'emotion' : 'essentielle';
      hit('clic', 'f=' + f, true);
      return;
    }
    var c = e.target.getAttribute && e.target.getAttribute('data-c');
    if (c === 'oui' || c === 'non') hit('cookies', 'c=' + c);
  }, true);
  // Signes d'intérêt, comptés une fois par visite : écoute d'un extrait, défilement, 15 s passées sur la page.
  var once = {};
  function one(e, q) { if (!once[e]) { once[e] = 1; hit(e, q); } }
  document.addEventListener('play', function () { one('ecoute'); }, true);
  window.addEventListener('scroll', function () {
    var h = document.documentElement;
    if (h.scrollTop + window.innerHeight > h.scrollHeight * 0.5) one('defile', 'p=50');
  }, { passive: true });
  setTimeout(function () { if (!document.hidden) one('reste', 't=15'); }, 15000);
})();
