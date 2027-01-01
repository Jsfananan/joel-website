/* Homepage path picker: two taps, one recommendation. Nothing is stored or sent except an anonymous analytics event. */
(function(){
var root=document.querySelector('[data-path]');if(!root)return;
var A={
 crm:{t:'The Client CRM',p:'$2,500, one time',d:'Every client, project, and next step in one place, updated from your client email each weeknight, so you know who you owe a follow-up.',u:'/client-crm/',l:'See the Client CRM'},
 solo:{t:'The Solopreneur plan',p:'From $900 a month',d:'We take on one slow part of your week at a time, with a monthly meeting and work in between.',u:'/services/fractional-caio.html#plans',l:'See what the plan includes'},
 engine:{t:'The Marketing Engine',p:'$5,500 to set up',d:'Paste in a rough draft or a transcript, and it becomes a newsletter, graphics, and social posts for you to review.',u:'/marketing-engine/',l:'See the Marketing Engine'},
 advisor:{t:'The Advisor plan',p:'From $1,750 a month',d:'We set priorities with you each month and work on your setup in between.',u:'/services/fractional-caio.html#plans',l:'See what the plan includes'},
 org:{t:'Start with the free call',p:'Priced after we talk',d:'The right help depends on how your teams work, so we\'d rather hear about it first and then tell you what we\'d do.',u:'/ai-operations/',l:'See what we do'}};
var X={'team|clients':'We set priorities with you each month and work on your setup in between. The Client CRM is included.',
 'solo|unsure':'We\'ll find the slow part of your week that costs you the most and start there, with a monthly meeting and work in between.',
 'team|unsure':'We\'ll find the task that costs your team the most time, then set priorities with you each month and work on your setup in between.'};
function choose(w,n){if(n==='marketing')return'engine';if(w==='org')return'org';if(w==='team')return'advisor';return n==='clients'?'crm':'solo';}
var who='',need='',q2=root.querySelector('.pp-2'),out=root.querySelector('.pp-out');
function show(){
 if(!who||!need)return;
 var k=choose(who,need),r=A[k];
 out.querySelector('h3').textContent=r.t;out.querySelector('.pp-p').textContent=r.p;
 out.querySelector('.pp-d').textContent=X[who+'|'+need]||r.d;
 var a=out.querySelector('.s-link');a.textContent=r.l;a.setAttribute('href',r.u);
 out.hidden=false;
 if(window.gtag)gtag('event','path_pick',{who:who,need:need,offer:k});
}
root.addEventListener('click',function(e){
 var b=e.target.closest('button[data-v]');if(!b)return;
 var g=b.closest('[data-q]');
 g.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',String(x===b));});
 if(g.getAttribute('data-q')==='who'){who=b.getAttribute('data-v');q2.hidden=false;}else need=b.getAttribute('data-v');
 show();
 var t=!need?q2:out,box=t.getBoundingClientRect();
 if(box.bottom>innerHeight-90)t.scrollIntoView({block:innerWidth<700?'center':'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
});
})();
