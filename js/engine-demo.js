/* Marketing Engine demo. Fills every <div data-engine-demo> on the page.
   The bike shop, its posts, and its graphics are invented for this demo. */
(function () {
    var hosts = document.querySelectorAll('[data-engine-demo]');
    if (!hosts.length) return;
    var teeth = '';
    for (var i = 0; i < 16; i++) teeth += '<rect x="93" y="3" width="14" height="24" rx="4" transform="rotate(' + (i * 22.5) + ' 100 100)"/>';
    var gear = '<svg viewBox="0 0 200 200" aria-hidden="true"><g fill="currentColor">' + teeth + '</g><circle cx="100" cy="100" r="66" fill="none" stroke="currentColor" stroke-width="22"/><circle cx="100" cy="100" r="20" fill="currentColor"/><g stroke="currentColor" stroke-width="11"><path d="M100 100V40M100 100l52 30M100 100l-52 30"/></g></svg>';
    var shop = 'Maple &amp; Third Bikes';
    var scenes = [
        ['Transcript', '<div class="eng-in"><p class="eng-l">Paste your transcript</p><div class="eng-f"><span class="ph">A transcript, an email, or rough notes. Paste it here.</span><i class="car"></i>' +
            '<div class="tr"><p><b>0:04</b>So every spring somebody rolls in and says, "it just needs a tune-up."</p><p><b>0:11</b>And nine times out of ten, I look at the chain first.</p>' +
            '<p><b>0:19</b>A chain wears a little every mile, and once it\'s worn it starts chewing up the gears.</p><p><b>0:31</b>You can check yours at home in about a minute. Here\'s how...</p></div>' +
            '<div class="mn"><span>Cut</span><span>Copy</span><span class="pa">Paste</span></div></div>' +
            '<div class="eng-act"><span class="eng-go"><u class="a">Generate my marketing</u><u class="b">Generating...</u></span><span class="eng-st"><i>Newsletter</i><i>Graphics</i><i>Social posts</i></span></div>' +
            '<svg class="eng-cur" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 2.5v17l4.6-4.3 2.9 6.3 3-1.4-2.9-6.2h6.3z" fill="#111827" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg></div>'],
        ['Newsletter', '<div class="eng-mail in"><header>From ' + shop + '<b>Your chain is trying to tell you something</b></header>' +
            '<div class="bk ban in" style="--i:1"><b>Is your chain slipping?</b><em>' + shop + '</em>' + gear + '</div>' +
            '<div class="txt"><p class="in" style="--i:2">When someone tells me their bike just needs a tune-up, I look at the chain first.</p><p class="in" style="--i:3">A worn chain chews up the gears it runs on, so catching it early keeps a small fix small. Here\'s how to check yours in about a minute.</p><span class="cta in" style="--i:4">Check my chain</span></div></div>'],
        ['Graphics', '<div class="eng-pics"><figure class="in"><div class="bk sq"><b>A worn chain eats your gears</b><em>' + shop + '</em>' + gear + '</div><figcaption>Square post</figcaption></figure>' +
            '<figure class="in" style="--i:1"><div class="bk st"><b>Check your chain in a minute</b>' + gear + '<em>' + shop + '</em></div><figcaption>Story</figcaption></figure>' +
            '<figure class="in" style="--i:2"><div class="bk wd"><b>Why your chain keeps slipping</b><em>' + shop + '</em>' + gear + '</div><figcaption>Link banner</figcaption></figure></div>'],
        ['Social posts', '<div class="eng-posts"><div class="eng-post in"><h4>Facebook</h4><p>Bike feeling jumpy when you push hard on a hill? That\'s often a worn chain.</p><p>Bring it by and we\'ll check it while you wait.</p></div>' +
            '<div class="eng-post in" style="--i:1"><h4>Instagram</h4><p>Your chain wears a little every mile, and a worn one takes your gears with it.</p><p>Swipe for the one-minute check you can do at home.</p></div>' +
            '<div class="eng-post in" style="--i:2"><h4>LinkedIn</h4><p>Most of the big repairs I see started as small ones nobody checked.</p><p>I wrote up the first thing I look at on every bike that comes through the shop.</p></div></div>'],
        ['You approve', '<div class="eng-rev"><h3 class="in">Ready for your review</h3><ul><li class="in" style="--i:1">Newsletter <span>Approved</span></li><li class="in" style="--i:2">Three graphics <span>Approved</span></li><li class="in" style="--i:3">Facebook post <span class="ed">You\'re editing</span></li><li class="in" style="--i:4">Instagram and LinkedIn posts <span>Approved</span></li></ul><p class="fin in" style="--i:5">Nothing goes out until you say so.</p></div>']
    ];
    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    hosts.forEach(function (h, n) {
        h.className = 'eng'; h.setAttribute('role', 'group'); h.setAttribute('aria-label', 'Marketing Engine demo with an example bike shop');
        h.innerHTML = '<div class="eng-top"><b>Marketing Engine</b><span>' + shop + '</span><button type="button" class="eng-pp">Pause</button></div><div class="eng-body"><div class="eng-tabs" role="tablist">' +
            scenes.map(function (s, i) { return '<button type="button" role="tab" id="eng' + n + 't' + i + '" aria-controls="eng' + n + 'p' + i + '">' + s[0] + '<i></i></button>'; }).join('') + '</div><div class="eng-stage">' +
            scenes.map(function (s, i) { return '<div class="eng-sc" role="tabpanel" tabindex="0" id="eng' + n + 'p' + i + '" aria-labelledby="eng' + n + 't' + i + '">' + s[1] + '</div>'; }).join('') + '</div></div>';
        var tabs = [].slice.call(h.querySelectorAll('.eng-tabs button')), panes = h.querySelectorAll('.eng-sc'), pp = h.querySelector('.eng-pp'), row = h.querySelector('.eng-tabs');
        var cur = 0, on = false, seen = false, held = still, t, D = 3400, D0 = 5500, tm = [];
        h.style.setProperty('--d', D + 'ms'); tabs[0].style.setProperty('--d', D0 + 'ms');
        var inp = h.querySelector('.eng-in'), hand = h.querySelector('.eng-cur');
        /* First screen: point at the field, right-click, paste, then press the button. */
        function at(el, fx, fy) {
            var a = el.getBoundingClientRect(), b = inp.getBoundingClientRect();
            hand.style.transform = 'translate(' + (a.left - b.left + a.width * fx) + 'px,' + (a.top - b.top + a.height * fy) + 'px)';
        }
        function intro() {
            tm.forEach(clearTimeout); tm = [];
            if (!on || cur !== 0) { inp.className = 'eng-in full'; return; }
            inp.className = 'eng-in'; hand.style.transform = 'translate(' + inp.offsetWidth * .8 + 'px,' + inp.offsetHeight * .95 + 'px)';
            var f = h.querySelector('.eng-f'), go = h.querySelector('.eng-go');
            [[250, function () { inp.classList.add('cur'); at(f, .3, .34); }],
             [800, function () { inp.classList.add('foc', 'tap'); }],
             [1000, function () { inp.classList.remove('tap'); inp.classList.add('menu'); }],
             [1300, function () { at(h.querySelector('.pa'), .45, .5); }],
             [1750, function () { inp.classList.add('hot', 'tap'); }],
             [1950, function () { inp.classList.remove('tap', 'menu', 'hot'); inp.classList.add('full'); }],
             [2900, function () { at(go, .6, .55); }],
             [3400, function () { inp.classList.add('tap', 'press'); }],
             [3650, function () { inp.classList.remove('tap', 'press'); inp.classList.add('gen'); }],
             [4000, function () { inp.classList.add('g1'); }],
             [4400, function () { inp.classList.add('g2'); }],
             [4800, function () { inp.classList.add('g3'); }]
            ].forEach(function (x) { tm.push(setTimeout(x[1], x[0])); });
        }
        function show(i) {
            cur = i;
            tabs.forEach(function (b, k) { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; panes[k].classList.toggle('on', k === i); });
            var b = tabs[i]; if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: b.offsetLeft - 16, behavior: still ? 'auto' : 'smooth' });
            clearTimeout(t); intro(); if (on) t = setTimeout(function () { show((cur + 1) % scenes.length); }, i ? D : D0);
        }
        function sync() {
            var want = seen && !held; pp.textContent = held ? 'Play' : 'Pause';
            if (want === on) return; on = want; h.classList.toggle('run', on); show(cur);
        }
        tabs.forEach(function (b, i) { b.addEventListener('click', function () { held = true; sync(); show(i); if (window.gtag) gtag('event', 'engine_demo_tab', { tab: scenes[i][0] }); }); });
        row.addEventListener('keydown', function (e) {
            var d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return;
            e.preventDefault(); held = true; sync(); show((cur + d + scenes.length) % scenes.length); tabs[cur].focus();
        });
        pp.addEventListener('click', function () { held = !held; sync(); });
        show(0); sync();
        if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; sync(); }, { threshold: .35 }).observe(h);
        else { seen = true; sync(); }
    });
})();
