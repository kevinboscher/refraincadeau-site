/* Offre de Noël : 5 € de remise sur les trois formules jusqu'au dimanche 13 décembre 2026 à 23 h 59 (heure de Paris).
   Code Stripe NOEL5, prérempli dans le lien. Après la date, la page revient seule aux prix normaux. */
(function () {
  if (Date.now() >= Date.parse('2026-12-13T23:59:00+01:00')) return;
  var OFF = 5;
  function cut(t) { return t.replace(/(\d+) €/g, function (m, n) { return (n - OFF) + ' €'; }); }
  document.querySelectorAll('a[href*="buy.stripe.com"]').forEach(function (a) {
    a.href += (a.href.indexOf('?') > -1 ? '&' : '?') + 'prefilled_promo_code=NOEL5';
    if (/\d+ €/.test(a.textContent)) a.textContent = cut(a.textContent);
  });
  document.querySelectorAll('.price .amount').forEach(function (el) {
    var n = parseInt(el.textContent, 10);
    if (n) el.innerHTML = '<s style="font-size:.55em;opacity:.55;font-weight:400">' + n + ' €</s> ' + (n - OFF) + ' €';
  });
  document.querySelectorAll('.badge, a[href="#tarifs"]').forEach(function (el) { el.textContent = cut(el.textContent); });
  var d = document.querySelector('.deadline');
  if (d) d.innerHTML = '<strong>Offre de Noël : 5 € offerts sur toutes les formules jusqu\'à dimanche 13 décembre minuit.</strong> Remise déjà appliquée au paiement. Livraison garantie avant le réveillon.';
})();
