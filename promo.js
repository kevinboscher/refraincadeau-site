/* Prix de Noël : 29, 39 et 49 € jusqu'au dimanche 13 décembre 2026 à 23 h 59 (heure de Paris),
   puis 34, 44 et 54 €. Aucune réduction affichée : seulement l'annonce de la hausse à venir.
   Après la date, l'annonce disparaît d'elle-même. */
(function () {
  if (Date.now() >= Date.parse('2026-12-13T23:59:00+01:00')) return;
  var UP = 5;
  document.querySelectorAll('.price .amount').forEach(function (el) {
    var n = parseInt(el.textContent, 10);
    if (!n) return;
    var p = document.createElement('div');
    p.style.cssText = 'font-size:.9rem;color:#b3261e;font-weight:600;margin:-2px 0 8px';
    p.textContent = n + ' € jusqu\'à dimanche minuit. Lundi, ' + (n + UP) + ' €';
    el.insertAdjacentElement('afterend', p);
  });
  var d = document.querySelector('.deadline');
  if (d) d.innerHTML = '<strong>Prix de Noël : 29 € jusqu\'à dimanche 13 décembre minuit. Lundi, le prix passe à 34 €.</strong> Livraison garantie avant le réveillon.';

  // Compte à rebours réel jusqu'à la hausse, sous chaque bouton d'achat principal.
  var END = Date.parse('2026-12-13T23:59:00+01:00');
  var spots = [];
  document.querySelectorAll('.hero a.btn[href*="buy.stripe.com"], #tarifs h2').forEach(function (el) {
    var p = document.createElement('p');
    p.style.cssText = 'margin:-8px 0 16px;font-size:.95rem;font-weight:600;color:#b3261e';
    if (el.tagName === 'H2') p.style.margin = '6px 0 14px';
    el.insertAdjacentElement('afterend', p);
    spots.push(p);
  });
  function tick() {
    var ms = END - Date.now();
    if (ms <= 0) { spots.forEach(function (p) { p.remove(); }); return; }
    var j = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5), m = Math.floor(ms % 36e5 / 6e4), sec = Math.floor(ms % 6e4 / 1e3);
    var t = (j ? j + ' j ' : '') + h + ' h ' + (m < 10 ? '0' : '') + m + ' min ' + (sec < 10 ? '0' : '') + sec + ' s';
    spots.forEach(function (p) {
      p.textContent = p.previousElementSibling && p.previousElementSibling.tagName === 'H2'
        ? 'Prix de Noël jusqu\'à dimanche minuit. Lundi, chaque formule augmente de 5 €. Plus que ' + t + ' à ce prix.'
        : '29 € jusqu\'à dimanche minuit. Lundi, 34 €. Plus que ' + t + ' à ce prix.';
    });
    setTimeout(tick, 1000);
  }
  tick();
})();
