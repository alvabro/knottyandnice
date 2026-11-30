/* Shared site script: builds the header and footer on every page, and
   fills in the phone number and email so they are not plain text in the page.
   Edit the menu once in nav() and the header and footer both update. */
(function () {
  // Contact details are kept in pieces so simple scrapers can't read them.
  var PHONE = ['501', '520', '0053'];
  var MAIL = ['hello', 'example.com'];   // placeholder: replace with the real email, split at the @

  var path = location.pathname;
  function cur(name) { return path.indexOf(name) > -1 ? ' aria-current="page"' : ''; }

  function nav(b) {
    return '<nav class="sitenav" aria-label="Main">' +
      '<span class="navlabel">Cabins:</span>' +
      '<a href="' + b + 'cabins/overcliff.html"' + cur('overcliff') + '>OVERCLIFF</a>' +
      '<a href="' + b + 'cabins/sunrise.html"' + cur('sunrise') + '>SUNRISE</a>' +
      '<a href="' + b + 'cabins/rustic.html"' + cur('rustic') + '>RUSTIC</a>' +
      '<a href="tel:+1' + PHONE.join('') + '">Call us</a>' +
      '</nav>';
  }

  var h = document.getElementById('site-header');
  if (h) {
    var b = h.getAttribute('data-base') || '';
    h.outerHTML =
      '<header class="nav">' +
        '<a class="logolink" href="' + b + 'index.html">' +
          '<picture class="logo-normal">' +
            '<source media="(max-width:560px)" srcset="' + b + 'images/knottyandnice-icon-header.jpg" width="115" height="50">' +
            '<img class="logo" src="' + b + 'images/knottyandnice-logo-header.jpg" alt="Knotty &amp; Nice" width="186" height="50">' +
          '</picture>' +
          '<picture class="logo-hover" aria-hidden="true">' +
            '<source media="(max-width:560px)" srcset="' + b + 'images/knottyandnice-icon-header-02.jpg">' +
            '<img class="logo" src="' + b + 'images/knottyandnice-logo-header-02.jpg" alt="" height="50">' +
          '</picture>' +
        '</a>' +
        nav(b) +
      '</header>';

    // Rollover images: only switch if the -02 files actually exist.
    var hov = document.querySelector('.logo-hover img');
    if (hov) {
      var link = hov.closest('.logolink');
      var ok = function () { link.classList.add('has-hover'); };
      var bad = function () { var p = hov.closest('picture'); if (p) p.remove(); };
      hov.addEventListener('load', ok);
      hov.addEventListener('error', bad);
      if (hov.complete) { if (hov.naturalWidth) ok(); else bad(); }
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    var f = document.getElementById('site-footer');
    if (f) {
      var fb = f.getAttribute('data-base') || '';
      f.outerHTML =
        '<footer><div class="wrap footrow">' +
          '<span>&copy; Knotty &amp; Nice Cabins. Hot Springs, Arkansas.</span>' +
          nav(fb) +
        '</div></footer>';
    }
    var i, els = document.querySelectorAll('[data-phone]');
    for (i = 0; i < els.length; i++) {
      els[i].innerHTML = '<a href="tel:+1' + PHONE.join('') + '">' + PHONE.join('-') + '</a>';
    }
    els = document.querySelectorAll('[data-email]');
    for (i = 0; i < els.length; i++) {
      var addr = MAIL[0] + '@' + MAIL[1];
      els[i].innerHTML = '<a href="mailto:' + addr + '">' + addr + '</a>';
    }
  });
})();
