/* Closes the full-screen menu when a link is tapped, Escape is pressed,
   or the window is widened past the point where the full menu shows. */
(function () {
    var toggle = document.querySelector('.mobile-nav-toggle');
    var nav = document.querySelector('.header-nav');
    if (!toggle || !nav) return;
    function sync() { toggle.setAttribute('aria-expanded', String(nav.classList.contains('active'))); }
    function close() { toggle.classList.remove('active'); nav.classList.remove('active'); sync(); }
    sync();
    toggle.addEventListener('click', sync);
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    window.matchMedia('(min-width: 1101px)').addEventListener('change', function (e) { if (e.matches) close(); });
})();
