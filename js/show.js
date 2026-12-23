/* Small page demos: call notes to proposal, the example week, and FAQ search.
   The people and businesses shown are invented. */
(function () {
    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function watch(el, fn) {
        if (!('IntersectionObserver' in window)) return fn(true);
        new IntersectionObserver(function (e) { fn(e[e.length - 1].isIntersecting); }, { threshold: .25 }).observe(el);
    }
    document.querySelectorAll('[data-notes-demo]').forEach(function (h) {
        var notes = h.querySelectorAll('.nd-notes span'), rows = h.querySelectorAll('.nd-r'), ok = h.querySelector('.nd-ok'),
            btn = h.parentNode.querySelector('.nd-foot button'), step = 0, last = rows.length + 1, seen = false, held = still, t;
        function paint() {
            notes.forEach(function (n, i) { n.classList.toggle('hot', i < step); });
            rows.forEach(function (r, i) { r.classList.toggle('in', i < step); });
            ok.classList.toggle('in', step >= last);
        }
        function tick() {
            clearTimeout(t); if (!seen || held) return;
            t = setTimeout(function () { step = step >= last ? 0 : step + 1; paint(); tick(); }, step >= last ? 5200 : step === 0 ? 1100 : 1350);
        }
        function label() { btn.textContent = held ? 'Play' : 'Pause'; }
        if (still) step = last;
        btn.addEventListener('click', function () { held = !held; if (!held && step >= last) step = 0; label(); paint(); tick(); });
        label(); paint(); watch(h, function (v) { seen = v; tick(); });
    });
    document.querySelectorAll('[data-week]').forEach(function (w) {
        var b = w.querySelectorAll('.wk-top button'), p = w.querySelector('p'), t, done = false;
        function set(a) {
            w.classList.toggle('after', a); b[0].setAttribute('aria-pressed', String(!a)); b[1].setAttribute('aria-pressed', String(a));
            p.textContent = p.getAttribute(a ? 'data-b' : 'data-a');
        }
        b[0].addEventListener('click', function () { done = true; clearTimeout(t); set(false); });
        b[1].addEventListener('click', function () { done = true; clearTimeout(t); set(true); });
        watch(w, function (v) { if (v && !done && !still) { done = true; t = setTimeout(function () { set(true); }, 2200); } });
    });
    var q = document.getElementById('fq'); if (!q) return;
    var out = document.getElementById('fq-out'), secs = [].slice.call(document.querySelectorAll('main section[id]')).filter(function (s) { return s.querySelector('.s-faq'); }), jump = document.querySelector('.s-jump');
    var stop = /^(a|an|the|i|my|is|it|to|do|does|can|how|what|for|of|in|and|or|you|your|will|should|with|be|me|are)$/;
    q.addEventListener('input', function () {
        var ws = q.value.toLowerCase().split(/[^a-z0-9$]+/).filter(function (w) { return w.length > 1 && !stop.test(w); }), n = 0;
        secs.forEach(function (s) {
            var k = 0;
            s.querySelectorAll('details').forEach(function (d) {
                var x = d.textContent.toLowerCase(), hit = ws.every(function (w) { return x.indexOf(w.length > 4 ? w.replace(/(ies|es|s|ing)$/, '') : w) > -1; });
                d.hidden = !hit; if (hit) k++; if (!ws.length) d.open = false;
            });
            s.hidden = !k; n += k;
        });
        jump.hidden = !!ws.length;
        out.innerHTML = !ws.length ? '' : n ? n + (n === 1 ? ' answer' : ' answers') + ' below' : 'Nothing on that yet. <a href="/#message">Send us the question</a> and we\'ll answer it.';
    });
})();
