/* Shared menu button: opens and closes, and closes itself on link tap,
   Escape, outside tap, or when the full menu fits again. */
(function () {
    var toggle = document.querySelector('.sh-toggle'), nav = document.querySelector('.sh-nav');
    if (!toggle || !nav) return;
    function set(open) {
        toggle.classList.toggle('active', open); nav.classList.toggle('active', open);
        toggle.setAttribute('aria-expanded', String(open));
    }
    toggle.addEventListener('click', function () { set(!nav.classList.contains('active')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
    document.addEventListener('click', function (e) { if (!e.target.closest('.sh')) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
    window.matchMedia('(min-width: 1061px)').addEventListener('change', function (e) { if (e.matches) set(false); });
})();
