// Phone menu toggle. Expects markup like:
//   <button class="nav-toggle" aria-controls="site-nav" aria-expanded="false">Menu</button>
//   <nav id="site-nav" class="site-nav">...</nav>
// Load with <script src="nav.js" defer></script>. No inline JS, so the CSP can stay script-src 'self'.
(function () {
  var toggle = document.querySelector('.nav-toggle');
  if (!toggle) return;
  var nav = document.getElementById(toggle.getAttribute('aria-controls'));
  if (!nav) return;

  function setOpen(open) {
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('nav-open', open);
  }

  toggle.addEventListener('click', function () {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  // Close after choosing a link (also handles same-page #anchors).
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });

  // Escape closes and returns focus to the button.
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });

  // Reset if the window grows past the phone breakpoint while open.
  var desktop = window.matchMedia('(min-width: 900px)');
  var onChange = function (mq) { if (mq.matches) setOpen(false); };
  if (desktop.addEventListener) desktop.addEventListener('change', onChange);
  else if (desktop.addListener) desktop.addListener(onChange);
})();
