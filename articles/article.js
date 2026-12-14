/* Quote and Home Check buttons on the article pages. Nothing is sent anywhere. */
(function () {
  'use strict';
  document.addEventListener('submit', function (e) {
    var f = e.target.closest ? e.target.closest('.cta-form') : null;
    if (!f) return;
    e.preventDefault();
    var input = f.querySelector('input'), err = f.querySelector('.err');
    var zip = (input.value || '').replace(/\D/g, '');
    if (zip && zip.length !== 5) { err.hidden = false; input.focus(); return; }
    err.hidden = true;
    if (zip) { try { localStorage.setItem('heaters.zip', zip); } catch (x) {} }
    location.href = '../index.html#' + (f.getAttribute('data-go') || 'quotes');
  });
})();
