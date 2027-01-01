/* Client CRM demo. Fills every <div data-crm-demo> on the page.
   The clients, emails, and amounts are invented for this demo. */
(function () {
    var hosts = document.querySelectorAll('[data-crm-demo]');
    if (!hosts.length) return;
    function row(i, late, what, who, when) { return '<li class="in" style="--i:' + i + '"><i></i><span>' + what + '<small>' + who + '</small></span><em class="' + late + '">' + when + '</em></li>'; }
    function card(name, who, amt, cls) { return '<div class="cr-x ' + (cls || '') + '"><b>' + name + '</b><span>' + who + '</span>' + (amt ? '<u>' + amt + '</u>' : '') + '</div>'; }
    function mail(i, who, says, did, how, ask) { return '<li><div class="cr-m in" style="--i:' + i + '"><small>' + who + '</small>"' + says + '"</div><div class="cr-d in' + (ask ? ' ask' : '') + '" style="--i:' + (i + 2) + '"><b>' + did + '</b>' + how + '</div></li>'; }
    var scenes = [
        ['Overnight', '<div class="cr-n"><p class="cr-t in">It reads last night\'s client email</p><ul>' +
            mail(1, 'Priya, Fernhill Studio', 'Sasha said you helped them. Do you have room for a team of six?', 'Added a new lead', 'With who referred them and a next step.') +
            mail(5, 'Omar, Cedar &amp; Rye Bakery', 'Signed agreement attached. When do we start?', 'Moved to Active', '$1,800 a month now counts.') +
            mail(9, 'Lee, Juniper Dental', 'Things are tight. Can we pick this up in the spring?', 'Asked you first', 'It wasn\'t clear, so it left you a question.', 1) + '</ul></div>'],
        ['Your day', '<div class="cr-k"><div class="on in"><b>$7,650</b>a month from active clients</div><div class="in" style="--i:1"><b>$2,200</b>a month in open proposals</div><div class="in" style="--i:2"><b>3</b>open projects</div></div>' +
            '<div class="cr-l in" style="--i:3"><p class="cr-t">Next steps</p><ul>' + row(4, 'late', 'Send the new intake checklist', 'Alder Street Physio', 'Late') + row(5, 'tod', 'Review the holiday sales numbers', 'Tidewater Books', 'Today') + row(6, '', 'Share the draft hiring plan', 'Copperline Coffee', 'Saturday') + '</ul></div>'],
        ['Pipeline', '<div class="cr-b"><div class="cr-c l"><p class="cr-h">Lead</p><div class="cr-w">' + card('Fernhill Studio', 'Reply with two times for a call') + card('Bright Harbor Tutoring', 'Call to learn what they need') + '</div></div>' +
            '<div class="cr-c p"><p class="cr-h">Proposal</p><div class="cr-w">' + card('Juniper Dental', 'Answer the question about timing', '$2,200') + '</div></div>' +
            '<div class="cr-c"><p class="cr-h">Active</p><div class="cr-w">' + card('Cedar &amp; Rye Bakery', 'Book the kickoff call', '$1,800', 'mv') + card('Tidewater Books', 'Review the sales numbers', '$1,500') + card('Alder Street Physio', 'Send the new intake checklist', '$2,400') + card('Copperline Coffee', 'Share the draft hiring plan', '$1,950') + '</div></div></div>'],
        ['Projects', '<div class="cr-p"><div class="in"><b>Second shop opening plan <span>60%</span></b>Copperline Coffee<div class="cr-g"><i style="--w:60%"></i></div>3 of 5 steps finished. Next is the hiring plan.</div>' +
            '<div class="in" style="--i:1"><b>One intake process for three locations <span>50%</span></b>Alder Street Physio<div class="cr-g"><i style="--w:50%"></i></div>2 of 4 steps finished. Next is the trial week.</div>' +
            '<div class="in" style="--i:2"><b>Holiday sales review <span>Waiting</span></b>Tidewater Books. Sasha is sending the December numbers.</div></div>'],
        ['You decide', '<div class="cr-q"><p class="cr-t in">A question for you</p><div class="bx in" style="--i:1"><p>Lee wants to pick this back up in the spring. Should Juniper Dental move to Paused?</p><small>From Lee\'s email last night</small><div class="cr-a in" style="--i:3"><span>Yes, check in again in April</span><span class="y">Save answer</span></div></div><p class="fin in" style="--i:5">When an email isn\'t clear, it asks you instead of guessing. The next update puts your answer in place.</p></div>']
    ];
    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    hosts.forEach(function (h, n) {
        h.className = 'eng crm'; h.setAttribute('role', 'group'); h.setAttribute('aria-label', 'Client CRM demo with made-up clients');
        h.innerHTML = '<div class="eng-top"><b>Client CRM</b><span>Riley\'s clients</span><button type="button" class="eng-pp">Pause</button></div><div class="eng-body"><div class="eng-tabs" role="tablist" aria-label="Client CRM screens">' +
            scenes.map(function (s, i) { return '<button type="button" role="tab" id="crm' + n + 't' + i + '" aria-controls="crm' + n + 'p' + i + '">' + s[0] + '<i></i></button>'; }).join('') + '</div><div class="eng-stage">' +
            scenes.map(function (s, i) { return '<div class="eng-sc" role="tabpanel" tabindex="0" id="crm' + n + 'p' + i + '" aria-labelledby="crm' + n + 't' + i + '">' + s[1] + '</div>'; }).join('') + '</div></div>';
        var tabs = [].slice.call(h.querySelectorAll('.eng-tabs button')), panes = h.querySelectorAll('.eng-sc'), pp = h.querySelector('.eng-pp'), row = h.querySelector('.eng-tabs');
        var cur = 0, on = false, seen = false, held = still, t, D = 4400, D0 = 7000;
        h.style.setProperty('--d', D + 'ms'); tabs[0].style.setProperty('--d', D0 + 'ms');
        function show(i) {
            cur = i;
            tabs.forEach(function (b, k) { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; panes[k].classList.toggle('on', k === i); });
            clearTimeout(t); if (on) t = setTimeout(function () { show((cur + 1) % scenes.length); }, i ? D : D0);
        }
        function sync() {
            var want = seen && !held; pp.textContent = held ? 'Play' : 'Pause';
            if (want === on) return; on = want; h.classList.toggle('run', on); show(cur);
        }
        tabs.forEach(function (b, i) { b.addEventListener('click', function () { held = true; sync(); show(i); if (window.gtag) gtag('event', 'crm_demo_tab', { tab: scenes[i][0] }); }); });
        row.addEventListener('keydown', function (e) {
            var d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1, Home: -cur, End: scenes.length - 1 - cur }[e.key]; if (d === undefined) return;
            e.preventDefault(); held = true; sync(); show((cur + d + scenes.length) % scenes.length); tabs[cur].focus();
        });
        pp.addEventListener('click', function () { held = !held; sync(); });
        show(0); sync();
        if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; sync(); }, { threshold: .35 }).observe(h);
        else { seen = true; sync(); }
    });
})();
