/* Shared site header. Edit the header here once and every page updates. */
(function () {
  var el = document.getElementById('site-header');
  if (!el) return;
  var b = el.getAttribute('data-base') || '';
  var path = location.pathname;
  function cur(name) { return path.indexOf(name) > -1 ? ' aria-current="page"' : ''; }
  el.outerHTML =
    '<header class="nav">' +
      '<a href="' + b + 'index.html">' +
        '<picture>' +
          '<source media="(max-width:560px)" srcset="' + b + 'images/knottyandnice-icon-header.jpg" width="115" height="50">' +
          '<img class="logo" src="' + b + 'images/knottyandnice-logo-header.jpg" alt="Knotty &amp; Nice" width="186" height="50">' +
        '</picture>' +
      '</a>' +
      '<nav aria-label="Main">' +
        '<span class="navlabel">Cabins:</span>' +
        '<a href="' + b + 'cabins/overcliff.html"' + cur('overcliff') + '>Overcliff</a>' +
        '<a href="' + b + 'cabins/sunrise.html"' + cur('sunrise') + '>Sunrise</a>' +
        '<a href="' + b + 'cabins/rustic.html"' + cur('rustic') + '>Rustic</a>' +
        '<a href="tel:+15015200053">Call us</a>' +
      '</nav>' +
    '</header>';
})();
