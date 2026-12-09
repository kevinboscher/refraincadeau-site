/* Mesure d'audience anonyme : aucun cookie, aucun identifiant, aucune adresse IP conservée.
   Compte seulement des totaux : pages vues, clics sur un bouton de commande, choix du bandeau cookies. */
(function () {
  var B = 'https://voeuxenmusique-studio.fr/m/ref/';
  function hit(e, q) {
    var u = B + e + (q ? '?' + q : '');
    // keepalive : la requête part même si la page est quittée aussitôt (clic vers le paiement).
    try { fetch(u, { mode: 'no-cors', keepalive: true, credentials: 'omit' }); }
    catch (x) { try { new Image().src = u; } catch (y) {} }
  }
  window.rcMesure = hit;
  if (/merci\.html$/.test(location.pathname)) hit('merci');
  else hit('vue', 'p=index');
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="buy.stripe.com"]');
    if (a) {
      var f = a.href.indexOf('gfu01') > -1 ? '24h' : a.href.indexOf('gfu02') > -1 ? 'emotion' : 'essentielle';
      hit('clic', 'f=' + f);
      return;
    }
    var c = e.target.getAttribute && e.target.getAttribute('data-c');
    if (c === 'oui' || c === 'non') hit('cookies', 'c=' + c);
  }, true);
})();
