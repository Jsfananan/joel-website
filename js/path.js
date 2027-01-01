/* Homepage path picker: two taps sort a messy week into one recommendation.
   Answers stay on the page; the only thing recorded is an anonymous analytics event. */
(function(){
var root=document.querySelector('[data-path]');if(!root)return;
var A={
 crm:{t:'The Client CRM',p:'$2,500, one time',d:'Every client, project, and next step in one place, updated from your client email each weeknight, so you know who you owe a follow-up.',n:'Needs Gmail, your own Claude and Google accounts, and a computer that\'s awake on weeknights with the Claude app open.',u:'/client-crm/',l:'See the Client CRM'},
 solo:{t:'The Solopreneur plan',p:'From $900 a month',d:'We take on one slow part of your week at a time, with a monthly meeting and work in between.',n:'Three-month term. It renews unless you cancel at least 30 days before.',u:'/services/fractional-caio.html#plans',l:'See what the plan includes'},
 engine:{t:'The Marketing Engine',p:'$5,500, one time',d:'Paste in a rough draft or a transcript, and it becomes a newsletter, graphics, and social posts for you to review.',n:'Takes about a month to set up, depending on how quickly you get back to us. Paid in two halves.',u:'/marketing-engine/',l:'See the Marketing Engine'},
 advisor:{t:'The Advisor plan',p:'From $1,750 a month',d:'We set priorities with you each month and work on your setup in between.',n:'Three-month term. It renews unless you cancel at least 30 days before.',u:'/services/fractional-caio.html#plans',l:'See what the plan includes'},
 org:{t:'Start with the free call',p:'Priced after we talk',d:'Most of our work is with small and medium-sized businesses. Tell us how your teams work, and we\'ll say if we\'re the right help and what we\'d do first.',u:'/ai-operations/',l:'See what we do'}};
var X={'team|clients':'We set priorities with you each month and work on your setup in between. The Client CRM is included if it fits how you keep track of clients.',
 'solo|unsure':'We\'ll find the slow part of your week that costs you the most and start there, with a monthly meeting and work in between.',
 'team|unsure':'We\'ll find the task that costs your team the most time, then set priorities with you each month and work on your setup in between.'};
/* note: [kind, before, after, x, y, tilt, depth], positions in % of the stage */
var N=[['clients','Reply to Dana','On today\'s list',23,15,-7,1.2],['marketing','Write the newsletter','Draft ready to review',72,11,5,.7],['ops','Onboard the new client','Checklist drafted',79,36,-4,1.4],
 ['marketing','Make the graphics','Ready to review',20,41,6,.8],['ops','Write the proposal','First draft ready',25,66,-5,1.3],['clients','Did Birch & Co. sign?','Marked as signed',77,63,7,.9],
 ['marketing','Post on LinkedIn','Posts drafted',50,78,-3,1.1],['clients','Priya wants a quote','Added as a lead',21,91,4,.6],['ops','Monthly report','First draft ready',80,89,-6,1]];
/* phone positions for the four notes shown there */
var S={0:[22,16],3:[72,19],4:[26,83],8:[77,80]};
function choose(w,n){if(n==='marketing')return'engine';if(w==='org')return'org';if(w==='team')return'advisor';return n==='clients'?'crm':'solo';}
var $=function(s){return root.querySelector(s);},all=function(s){return[].slice.call(root.querySelectorAll(s));};
var card=$('.pp-in'),stage=$('.pp-stage'),who='',need='',step=1,still=matchMedia('(prefers-reduced-motion: reduce)').matches,timer;
N.forEach(function(n,i){
 var e=document.createElement('div');e.className='pp-n'+(S[i]?'':' far');
 var f=document.createElement('i'),b=document.createElement('b'),s=document.createElement('span');
 b.textContent=n[1];s.textContent=n[2];f.appendChild(b);f.appendChild(s);e.appendChild(f);f.style.animationDelay=(i*.09)+'s';stage.appendChild(e);n.el=e;});
function place(){
 var k=0,slim=innerWidth<=900;
 N.forEach(function(n,i){
  var s=n.el.style,c=n.el.classList,x=slim&&S[i]?S[i][0]:n[3],y=slim&&S[i]?S[i][1]:n[4],r=n[5],mine=step===3&&n[0]===need,find=step===3&&need==='unsure';
  c.toggle('tidy',mine);c.toggle('away',step===3&&!mine&&!find);
  if(mine){x=50;y=slim?35+k*26:42+k*21;r=0;s.transitionDelay=(.12*k)+'s';k++;}
  else s.transitionDelay='0s';
  s.setProperty('--x',x);s.setProperty('--y',y);s.setProperty('--r',r+'deg');s.setProperty('--d',n[6]);});
 stage.setAttribute('data-who',who);stage.setAttribute('data-step',step);
 $('.pp-me em').textContent=step===3?(need==='unsure'?'Let\'s find it':'Sorted'):who?({solo:'You',team:'You and your team',org:'You and your teams'})[who]:'Your week';
}
function go(n,focus){
 step=n;
 all('.pp-s').forEach(function(p,i){var on=i===n-1;p.classList.toggle('on',on);p.classList.toggle('past',i<n-1);p.inert=!on;});
 card.style.setProperty('--p',n===3?1:n===2?.5:.06);
 $('.pp-c').textContent=n===3?'Where we\'d start':'Question '+n+' of 2';
 $('.pp-back').hidden=n===1;
 stage.classList.remove('live');void stage.offsetWidth;stage.classList.add('live');
 place();
 if(focus){var h=$('.pp-s.on h3');h.focus({preventScroll:true});
  var t=card.getBoundingClientRect().top;if(innerWidth<900&&(t<0||t>innerHeight*.4))scrollTo({top:t+scrollY-80,behavior:still?'instant':'smooth'});}
}
function result(){
 var k=choose(who,need),r=A[k],o=$('.pp-out');
 o.querySelector('h3').textContent=r.t;o.querySelector('.pp-p').textContent=r.p;o.querySelector('.pp-d').textContent=X[who+'|'+need]||r.d;
 o.querySelector('.pp-t').textContent=r.n||'';o.querySelector('.pp-t').hidden=!r.n;
 o.querySelector('.pp-alt').hidden=!(who==='solo'&&k==='engine');
 var a=o.querySelector('.pp-more');a.textContent=r.l;a.setAttribute('href',r.u);
 if(window.gtag)gtag('event','path_pick',{who:who,need:need,offer:k});
}
root.addEventListener('click',function(e){
 if(e.target.closest('.pp-back')){clearTimeout(timer);go(step-1,true);return;}
 var b=e.target.closest('button[data-v]');if(!b)return;
 var g=b.closest('[data-q]'),q=g.getAttribute('data-q'),v=b.getAttribute('data-v');
 g.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',String(x===b));});
 if(q==='who'){if(v!==who){need='';all('[data-q=need] button').forEach(function(x){x.setAttribute('aria-pressed','false');});}who=v;}else{need=v;result();
  document.dispatchEvent(new CustomEvent('path:need',{detail:v}));}
 place();clearTimeout(timer);
 timer=setTimeout(function(){go(q==='who'?2:3,true);},still?0:280);
});
if(!still&&matchMedia('(hover:hover)').matches)card.addEventListener('pointermove',function(e){
 var r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
 stage.style.setProperty('--px',(x-.5).toFixed(3));stage.style.setProperty('--py',(y-.5).toFixed(3));
 var b=e.target.closest('button[data-v]');if(b){var q=b.getBoundingClientRect();b.style.setProperty('--mx',(e.clientX-q.left)+'px');b.style.setProperty('--my',(e.clientY-q.top)+'px');}
});
/* only float while on screen */
if('IntersectionObserver'in window)new IntersectionObserver(function(v){stage.classList.toggle('live',v[0].isIntersecting);}).observe(stage);else stage.classList.add('live');
addEventListener('resize',place);go(1);
})();
