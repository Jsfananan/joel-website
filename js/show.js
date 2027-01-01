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
/* Try-it tool and build gallery. Every client, number, and message here is invented. */
(function () {
    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var box = document.querySelector('[data-try]');
    if (box) {
        var P = function (i, c) { return ' class="' + (c ? c + ' ' : '') + 'pop" style="--i:' + i + '"'; };
        var row = function (i, on, t, d, a) { return '<div' + P(i, 'g-row' + (on ? ' dn' : '')) + '><span class="g-ck' + (on ? ' on' : '') + '">' + (on ? '&#10003;' : '') + '</span><span>' + t + '</span><span class="g-due">' + d + '</span><span class="g-av' + (a === 'Y' ? ' b' : '') + '">' + a + '</span></div>'; };
        var ask = function (i, q, r, u) { return '<div' + P(i, 'g-q') + '><span>' + q + '</span><p>' + r + '</p><em' + (u ? ' class="u">Needs you' : '>Draft ready') + '</em></div>'; };
        var parts = [['Client work', 54, '#3A5FC8'], ['Proposals', 20, '#D0673A'], ['Admin', 16, '#2A8C6A'], ['Meetings', 10, '#B07FD0']], C = 2 * Math.PI * 70, at = 0;
        var ring = parts.map(function (s, i) { var len = C * s[1] / 100, o = '<circle class="s" style="--i:' + i + '" cx="100" cy="100" r="70" stroke="' + s[2] + '" stroke-dasharray="' + (len - 2) + ' ' + C + '" stroke-dashoffset="' + (-at) + '"><title>' + s[0] + ' ' + s[1] + '%</title></circle>'; at += len; return o; }).join('');
        var wave = ''; for (var w = 0; w < 46; w++) wave += '<i style="height:' + (18 + Math.abs(Math.sin(w * 1.7) * Math.cos(w * .6)) * 82).toFixed(0) + '%"></i>';
        var T = [
            ['Proposals', 'proposals', 'Your call notes', ['dana, birch &amp; co, 2 offices', 'new hires wait days for answers', 'workshop + a handbook?', 'before march'], 'Proposal', 'Draft',
                '<div class="g-doc pop" style="--i:2"><b class="t">A better first week for new hires</b><small>Prepared for Dana at Birch &amp; Co.</small><div' + P(4) + '><b>Problem</b><span>New hires wait days for answers</span></div><div' + P(5) + '><b>The work</b><span>A workshop and a handbook</span></div><div' + P(6) + '><b>Timing</b><span>Finished before March</span></div><div' + P(7) + '><b>Price</b><em>You fill this in</em></div></div>',
                "You add the price, fix anything that's off, and send it."],
            ['Client onboarding', 'client onboarding', 'What you do by hand', ['write the welcome email again', 'ask for the logo... and the logins', 'explain how we work', 'find a kickoff time'], 'New client: Birch &amp; Co.', '2 of 5 done',
                '<div class="g-bar"><i></i></div>' + row(2, 1, 'Send the welcome email', 'Mon', 'AI') + row(3, 1, 'Ask for the logo and logins', 'Mon', 'AI') + row(4, 0, 'Hold the kickoff call', 'Wed', 'Y') + row(5, 0, 'Share how we work together', 'Thu', 'AI') + row(6, 0, 'Check in on the first week', 'Fri', 'Y'),
                'You approve the messages and show up for the kickoff call.'],
            ['Meeting notes', 'meeting notes', 'What came out of the meeting', ['47 minutes of recording', 'two decisions, somewhere', "sam said he'd do... something", 'next call thursday?'], 'Tuesday project call', '47 min',
                '<div class="g-wave pop" style="--i:1">' + wave + '</div><div class="g-two"><div' + P(4) + '><b class="t">Decided</b><div class="g-li">Launch in May</div><div class="g-li">Skip the printed brochure</div></div><div' + P(6) + '><b class="t">To do</b><div class="g-li"><span class="g-av">S</span>Sam sends the vendor list by Friday</div><div class="g-li"><span class="g-av b">Y</span>You confirm Thursday\'s call</div></div></div>',
                'You check the names and dates, then share it.'],
            ['Reporting', 'reporting', 'Where the numbers live', ['a spreadsheet', 'another spreadsheet', 'the invoice app', 'that email from tuesday'], 'Where the hours went', 'This month',
                '<div class="g-rep"><svg viewBox="0 0 200 200" role="img" aria-label="Donut chart of an example month: client work 54%, proposals 20%, admin 16%, meetings 10%">' + ring + '<text x="100" y="99" text-anchor="middle" font-size="33" font-weight="700" fill="#1A2B5B" font-family="Crimson Text,Georgia,serif">162</text><text x="100" y="118" text-anchor="middle" font-size="13" fill="#4A5568" font-family="Inter,sans-serif">hours</text></svg><div>' +
                parts.map(function (s, i) { return '<div' + P(i * 2 + 2, 'g-key') + '><i style="background:' + s[2] + '"></i><span>' + s[0] + '</span><b>' + s[1] + '%</b></div>'; }).join('') + '<p' + P(10, 'g-flag') + '>Worth a look: one invoice is 30 days late.</p></div></div>',
                'You check the numbers and decide what to change.'],
            ['Customer questions', 'customer questions', 'Your inbox this morning', ['do you work weekends?', 'can i move my appointment', "i'd like a refund", 'are you taking new clients'], 'Replies', '4 waiting',
                ask(2, 'Do you work weekends?', 'We do, Saturdays from 9 to 1.') + ask(3, 'Can I move my appointment?', 'Of course. Would Thursday at 2 work?') + ask(4, 'Are you taking new clients?', "Yes! Here's how to get started.") + ask(5, "I'd like a refund.", 'Saved for you, with the order attached.', 1),
                'You approve the simple ones and answer the one that needs you.'],
            ['Marketing', 'marketing', 'What you start with', ['one good idea from a client call', 'no time to write it up', 'should be a post', 'and an email... and a graphic'], 'Next week', 'Ready to review',
                '<div class="g-cal"><div' + P(2) + '><b>Mon</b><div class="c"><b>Newsletter</b>The first week matters most</div></div><div' + P(3) + '><b>Tue</b><div class="c"><b>LinkedIn</b>What new hires ask on day one</div></div><div' + P(4) + '><b>Wed</b><div class="c im"><i>Day one, done right</i><span>Graphic</span></div></div><div' + P(5) + '><b>Thu</b><div class="c"><b>Facebook</b>A question for other owners</div></div><div' + P(6) + '><b>Fri</b><div class="c"><b>Email</b>Want the checklist?</div></div></div>',
                'You edit it until it sounds like you, then schedule it.']
        ];
        var tabs = box.querySelector('.ty-p'), ty = box.querySelector('.ty'), h = box.querySelector('input'), lab = box.querySelector('.ty-h label span'), yr = box.querySelector('.ty-h strong'), yt = box.querySelector('.ty-h p span'), cur = 0;
        var hours = function () {
            var n = +h.value; lab.textContent = 'Hours a week you spend on ' + T[cur][1] + ': ' + n;
            yr.textContent = (n * 52).toLocaleString('en-US') + ' hours a year'; yt.textContent = 'on ' + T[cur][1] + ' alone';
            h.setAttribute('aria-valuetext', n + (n === 1 ? ' hour' : ' hours') + ' a week, ' + n * 52 + ' a year');
        };
        var pick = function (i, user) {
            cur = i; var t = T[i];
            [].forEach.call(tabs.children, function (b, k) { b.setAttribute('aria-pressed', String(k === i)); });
            ty.classList.remove('go'); void ty.offsetWidth;
            ty.children[0].innerHTML = '<p class="ty-t">' + t[2] + '</p>' + t[3].map(function (x, k) { return '<span class="pop" style="--i:' + k * .5 + '">' + x + '</span>'; }).join('');
            ty.children[2].innerHTML = '<div class="ty-top"><b>' + t[4] + '</b><span>' + t[5] + '</span></div><div class="ty-in">' + t[6] + '</div><p class="you pop" style="--i:8">' + t[7] + '</p>';
            ty.classList.add('go'); hours();
            if (user && window.gtag) gtag('event', 'try_it_task', { task: t[0] });
        };
        T.forEach(function (t, i) { var b = document.createElement('button'); b.type = 'button'; b.textContent = t[0]; b.addEventListener('click', function () { pick(i, true); }); tabs.appendChild(b); });
        h.addEventListener('input', hours);
        document.addEventListener('path:need', function (e) { var k = { clients: 4, marketing: 5, ops: 1 }[e.detail]; if (k !== undefined) pick(k); });
        /* Hold the tallest task's height so the slider doesn't jump when the task changes. */
        var fit = function () { var c = cur, m = 0; ty.children[2].style.minHeight = ''; T.forEach(function (t, i) { pick(i); m = Math.max(m, ty.children[2].offsetHeight); }); ty.children[2].style.minHeight = m + 'px'; pick(c); };
        var wide = 0, again = function () { if (innerWidth !== wide) { wide = innerWidth; fit(); } };
        cur = 1; again(); window.addEventListener('resize', again); if (document.fonts) document.fonts.ready.then(fit);
    }
    var gl = document.querySelector('.gl'); if (!gl) return;
    var held = still, btn = document.querySelector('.gl-note button'), q = gl.querySelector('.q'), line = q.getAttribute('data-q'), tt;
    var seg = gl.querySelectorAll('.seg button'), v3 = gl.querySelector('.v3'), v4 = gl.querySelector('.v4'), S = [['Quarter', '4.5', '28%'], ['Half', '8', '50%'], ['Whole', '16', '100%']], si = 0, own = false;
    function share(i) {
        si = i; [].forEach.call(seg, function (b, k) { b.setAttribute('aria-pressed', String(k === i)); });
        v3.querySelector('.fz b').textContent = 'About ' + S[i][1] + ' cubic feet'; v3.querySelector('.fz i').style.setProperty('--f', S[i][2] === '100%' ? '78%' : S[i][2] === '50%' ? '42%' : '23%');
        v3.querySelector('.go').textContent = 'Reserve a ' + S[i][0].toLowerCase();
    }
    [].forEach.call(seg, function (b, i) { b.addEventListener('click', function () { own = true; share(i); }); });
    function type(n) { clearTimeout(tt); q.textContent = line.slice(0, n); if (n < line.length) tt = setTimeout(function () { type(n + 1); }, 38); }
    [].forEach.call(gl.querySelectorAll('.gl-v'), function (v) {
        var on = false, t, seen = false, n = 0;
        function step() {
            clearTimeout(t); if (held || !seen || n > 6) return; n++;
            if (v === v3) { v.classList.add('b'); if (on && !own) share((si + 1) % 3); on = true; }
            else { on = !on; if (v === v4 && !on) v.classList.toggle('alt'); v.classList.toggle('b', on); if (v.classList.contains('v2') && !on) type(0); }
            t = setTimeout(step, v === v3 ? 2600 : on ? 5400 : 1700);
        }
        v.go = function () { n = 0; on = v.classList.contains('b') && v !== v3 ? false : on; step(); };
        if (still || !('IntersectionObserver' in window)) { v.classList.add('b'); return; }
        new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; clearTimeout(t); if (seen) t = setTimeout(step, 600); }, { threshold: .3 }).observe(v);
    });
    share(0); if (still) q.textContent = line; else type(0);
    btn.textContent = held ? 'Play' : 'Pause';
    btn.addEventListener('click', function () { held = !held; btn.textContent = held ? 'Play' : 'Pause'; if (!held) [].forEach.call(gl.querySelectorAll('.gl-v'), function (v) { if (v.go) v.go(); }); });
})();
