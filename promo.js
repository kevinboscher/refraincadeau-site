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
    p.textContent = 'Prix de Noël jusqu\'à dimanche, ensuite ' + (n + UP) + ' €';
    el.insertAdjacentElement('afterend', p);
  });
  var d = document.querySelector('.deadline');
  if (d) d.innerHTML = '<strong>Prix de Noël : dès 29 € jusqu\'à dimanche 13 décembre minuit, ensuite 34 €.</strong> Livraison garantie avant le réveillon.';
})();
