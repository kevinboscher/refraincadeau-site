/* Mesure d'audience anonyme : aucun cookie, aucun identifiant, aucune adresse IP conservée.
   Compte seulement des totaux : pages vues, clics sur un bouton de commande, choix du bandeau cookies. */
(function () {
  var B = 'https://voeuxenmusique-studio.fr/m/ref/';
  function hit(e, q) { try { new Image().src = B + e + (q ? '?' + q : ''); } catch (x) {} }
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
