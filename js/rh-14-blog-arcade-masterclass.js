(function(){
/* RH Blog-Bausteine (23.12.2026):
   1) RH Arcade in jedem Blogartikel, relativ weit oben, nie direkt neben einer anderen Box.
   2) Masterclass als Kachel unten im Bereich "Weiter lernen" neben dem Kurs. */
if(window.__rhBlogBau)return;window.__rhBlogBau=1;
var m=location.pathname.match(/^\/blog\/([^\/]+)\/?$/);if(!m)return;
var EN=/^en-/.test(m[1]);
var SRC="https://6b29638693cada052e7ddda8--mellow-lolly-53d8aa.netlify.app/gast";
var FORM='/forms/2149814036/embed.js';
var T=EN?{k:'The Host Game',h:'Learning should be <em>fun.</em>',p:'Play a round of the Restaurant Hero host game. Along the way you answer a few short questions about your business and get your personal plan with three next steps at the end.',b:'Play now',m:'Tap and play',s:['Free','About 3 minutes','Personal plan'],x:'Close'}
:{k:'Das Gastgeber-Spiel',h:'Lernen soll <em>Spa\u00df machen.</em>',p:'Spiel eine Runde im Gastgeber-Spiel von Restaurant Hero. Unterwegs beantwortest du ein paar kurze Fragen zu deinem Betrieb und bekommst am Ende deinen pers\u00f6nlichen Plan mit drei n\u00e4chsten Schritten.',b:'Jetzt spielen',m:'Tippen und losspielen',s:['Kostenlos','Etwa 3 Minuten','Pers\u00f6nlicher Plan'],x:'Schlie\u00dfen'};
var css=''
+'.rh-arc{position:relative;left:50%;transform:translateX(-50%);width:min(1080px,calc(100vw - 32px));margin:72px 0 64px;border-radius:24px;overflow:hidden;background:radial-gradient(70% 90% at 85% 20%,rgba(221,0,4,.28),transparent 60%),radial-gradient(60% 70% at 0% 100%,rgba(221,0,4,.12),transparent 60%),#0E132B;color:#C9CCD8;font-family:Inter,Helvetica,Arial,sans-serif;box-shadow:0 30px 60px -30px rgba(14,19,43,.55)}'
+'.rh-arc *{box-sizing:border-box}.rh-arc-g{display:flex;flex-wrap:wrap;align-items:center;gap:40px;padding:56px 52px}.rh-arc-t{flex:1 1 320px;min-width:0}'
+'.rh-arc-k{display:flex;align-items:center;gap:10px;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#ff8a8c;margin:0 0 16px}'
+'.rh-arc h3.rh-arc-h{font-family:Inter,Helvetica,Arial,sans-serif!important;font-size:38px!important;line-height:1.08!important;font-weight:800!important;color:#fff!important;margin:0 0 16px!important;letter-spacing:-1px}.rh-arc h3.rh-arc-h em{font-style:normal;color:#ff4d50}'
+'.rh-arc p.rh-arc-p{font-size:17px!important;line-height:1.6!important;color:#C9CCD8!important;margin:0 0 22px!important}'
+'.rh-arc-games{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 26px}.rh-arc-games span{font:700 13px Inter,Arial,sans-serif;color:#fff;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);border-radius:30px;padding:8px 14px}'
+'.rh-arc-b{display:inline-flex;align-items:center;gap:10px;background:#DD0004;color:#fff!important;border:0;border-radius:6px;padding:17px 30px;font:800 17px Inter,Helvetica,Arial,sans-serif;cursor:pointer;text-decoration:none!important;box-shadow:0 12px 30px -10px rgba(221,0,4,.7);transition:transform .2s,box-shadow .2s;animation:rhArcPulse 2.4s ease-in-out infinite}'
+'.rh-arc-b:hover{transform:translateY(-2px);box-shadow:0 18px 36px -10px rgba(221,0,4,.85)}@keyframes rhArcPulse{50%{box-shadow:0 12px 40px -6px rgba(221,0,4,.95)}}'
+'.rh-arc-s{display:flex;flex-wrap:wrap;gap:16px;font-size:13px;font-weight:600;color:#aeb3c7;margin-top:18px}.rh-arc-s span:before{content:"\\2713";color:#ff8a8c;margin-right:6px}'
+'.rh-arc-m{flex:0 0 300px;height:380px;position:relative;cursor:pointer;border-radius:20px;overflow:hidden;background:#151b38;box-shadow:0 0 0 1px rgba(255,255,255,.08),0 25px 50px -20px rgba(0,0,0,.6);transition:transform .3s}.rh-arc-m:hover{transform:translateY(-4px) rotate(-.5deg)}'
+'.rh-arc-m iframe{position:absolute;left:50%;top:50%;width:600px;height:760px;border:0;transform:translate(-50%,-50%) scale(.5);pointer-events:none}'
+'.rh-arc-m .rh-arc-play{position:absolute;left:50%;bottom:18px;transform:translateX(-50%);background:rgba(14,19,43,.85);color:#fff;font:700 13px Inter,Arial,sans-serif;padding:9px 16px;border-radius:30px;border:1px solid rgba(255,255,255,.2);white-space:nowrap}'
+'#rh-arc-ov{position:fixed;inset:0;z-index:2147483000;background:#0E132B;display:none}#rh-arc-ov iframe{width:100%;height:100%;border:0;display:block}'
+'#rh-arc-x{position:absolute;top:12px;right:12px;z-index:2;background:#fff;color:#0E132B;border:0;border-radius:4px;padding:8px 14px;font:700 14px Inter,Arial,sans-serif;cursor:pointer}'
+'html.rh-arc-lock,html.rh-arc-lock body{overflow:hidden}'
+'@media(max-width:760px){.rh-arc{margin:48px 0}.rh-arc-g{padding:36px 24px;gap:28px}.rh-arc h3.rh-arc-h{font-size:30px!important}.rh-arc-m{flex:1 1 100%;height:340px}}'
+'.rhr-kb.rh-mck{align-items:center;gap:18px}.rh-mck-i{flex:0 0 96px;width:96px;height:72px;border-radius:8px;background-size:cover;background-position:center}'
+'@media(max-width:640px){.rh-mck-i{display:none}}';
function addCss(){if(document.getElementById('rh-bau-css'))return;var s=document.createElement('style');s.id='rh-bau-css';s.textContent=css;document.head.appendChild(s)}
function body(){return document.querySelector('.rhr-body')||document.querySelector('.blog-post-body')}
function rhSlot(b,el,target,avoid){
var kids=[].slice.call(b.children);
var plain=function(e){return !!e&&/^(P|UL|OL|BLOCKQUOTE)$/.test(e.tagName)&&!e.className&&e.textContent.trim().length>0};
var skip=/^(In diesem Artikel|Das lernst du|Fazit|Weiterf(ü|ue)hrendes|Diese Artikel|H(ä|ae)ufige Fragen|FAQ|In this article|What you|Conclusion|Further|Frequently)/i;
var stop=kids.length;kids.forEach(function(x,i){if(x.tagName==='H2'&&/^\s*(Fazit|Conclusion|H(ä|ae)ufige Fragen|FAQ|Frequently)/i.test(x.textContent)&&i<stop)stop=i});
var bx=[];kids.forEach(function(x,i){if(x.matches&&x.matches(avoid))bx.push(i)});
var firstH2=-1;kids.forEach(function(x,i){if(firstH2<0&&x.tagName==='H2')firstH2=i});
var best=null,bs=1e9;
for(var i=Math.max(2,firstH2+2);i<stop;i++){var x=kids[i];var isH=(x.tagName==='H2'||x.tagName==='H3')&&!x.className&&!skip.test(x.textContent.trim());var isP=plain(x);if(!isH&&!isP)continue;if(!plain(kids[i-1]))continue;var near=bx.some(function(j){return j>=i-3&&j<=i+2});if(near)continue;var sc=Math.abs(i-target(kids.length,bx))+(isH?0:4);if(sc<bs){bs=sc;best=x}}
if(!best)return false;best.parentNode.insertBefore(el,best);return true}
function arcade(b){
if(document.querySelector('.rh-arc'))return;
var el=document.createElement('div');el.className='rh-arc';
el.innerHTML='<div class="rh-arc-g"><div class="rh-arc-t"><div class="rh-arc-k"></div><h3 class="rh-arc-h"></h3><p class="rh-arc-p"></p><div class="rh-arc-games"><span>Hero Run</span><span>Sp\u00fclk\u00fcche</span><span>Hero Express</span></div><button type="button" class="rh-arc-b" data-rh-arc-open=""></button><div class="rh-arc-s"></div></div><div class="rh-arc-m" data-rh-arc-open="" role="button"><iframe title="Vorschau Gastgeber-Spiel" tabindex="-1" aria-hidden="true" scrolling="no"></iframe><span class="rh-arc-play"></span></div></div>';
el.querySelector('.rh-arc-k').textContent=T.k;el.querySelector('.rh-arc-h').innerHTML=T.h;el.querySelector('.rh-arc-p').textContent=T.p;
el.querySelector('.rh-arc-b').textContent='\u25b6\u00a0 '+T.b;el.querySelector('.rh-arc-play').textContent='\u25b6 '+T.m;el.querySelector('.rh-arc-m').setAttribute('aria-label','Gastgeber-Spiel');
T.s.forEach(function(x){var sp=document.createElement('span');sp.textContent=x;el.querySelector('.rh-arc-s').appendChild(sp)});
var pk=b.querySelector('.rhpk');var pki=pk?[].slice.call(b.children).indexOf(pk):-1;if(!rhSlot(b,el,function(n){return pki>=0?Math.max(pki+6,n*0.45):n*0.3},'.rhpk'))return;
var pv=el.querySelector('.rh-arc-m iframe');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){pv.src=SRC;io.disconnect()}})},{rootMargin:'300px'});io.observe(pv)}else pv.src=SRC;
var ov=document.getElementById('rh-arc-ov');if(!ov){ov=document.createElement('div');ov.id='rh-arc-ov';ov.setAttribute('aria-hidden','true');var x=document.createElement('button');x.type='button';x.id='rh-arc-x';x.textContent=T.x+' \u2715';ov.appendChild(x);document.body.appendChild(ov)}
function open(){if(!ov.querySelector('iframe')){var f=document.createElement('iframe');f.src=SRC;f.allow='fullscreen; autoplay';f.title='Gastgeber-Spiel';f.addEventListener('load',function(){try{f.contentWindow.postMessage({type:'rh-play'},'*')}catch(e){}});ov.appendChild(f)}ov.style.display='block';ov.setAttribute('aria-hidden','false');document.documentElement.classList.add('rh-arc-lock')}
function close(){ov.style.display='none';ov.setAttribute('aria-hidden','true');document.documentElement.classList.remove('rh-arc-lock')}
[].slice.call(el.querySelectorAll('[data-rh-arc-open]')).forEach(function(n){n.addEventListener('click',open)});
document.getElementById('rh-arc-x').addEventListener('click',close);
document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
leadForm();
window.addEventListener('message',function(e){if(String(e.origin).indexOf('netlify.app')<0)return;var d=e.data||{};if(d.type==='rh-exit')close();if(d.type==='rh-lead')lead(d)});
}
function leadForm(){
if(document.getElementById('rh-arc-lead'))return;
var box=document.createElement('div');box.id='rh-arc-lead';box.style.display='none';box.setAttribute('aria-hidden','true');document.body.appendChild(box);
var sink=document.createElement('iframe');sink.name='rh-arc-sink';sink.title='RH Spiel';sink.style.display='none';sink.setAttribute('aria-hidden','true');document.body.appendChild(sink);
fetch(FORM,{credentials:'same-origin'}).then(function(r){return r.text()}).then(function(js){
var buf='';var fake={write:function(h){buf+=h},writeln:function(h){buf+=h+'\n'}};
try{(new Function('document',js))(fake)}catch(e){}
var t=document.createElement('div');t.innerHTML=buf;[].slice.call(t.querySelectorAll('script,link,style')).forEach(function(n){n.remove()});
var f=t.querySelector('form');if(f)box.appendChild(f)}).catch(function(){});
}
function txt(x){if(x==null)return'';if(typeof x==='string')return x;if(typeof x==='object')return x.name||x.title||x.de||x.label||JSON.stringify(x);return String(x)}
function setv(f,n,v){var el=f.querySelector('[name="'+n+'"]');if(el)el.value=String(v||'').slice(0,4000)}
function lead(d){try{if(!d||!d.email||!d.consent)return;var f=document.querySelector('#rh-arc-lead form');if(!f||f.getAttribute('data-sent')===d.email)return;
setv(f,'form_submission[email]',d.email);setv(f,'form_submission[name]',String(d.email).split('@')[0]);
setv(f,'form_submission[custom_22]',txt(d.profile)||txt(d.result));setv(f,'form_submission[custom_23]',txt(d.path));
setv(f,'form_submission[custom_24]',JSON.stringify(d.answers||{}));setv(f,'form_submission[custom_25]',txt(d.heard));
setv(f,'form_submission[custom_26]',JSON.stringify({spiel:d.game,sprache:d.lang,einwilligung:d.consent,angebote:d.offers,tags:d.tags,seite:location.pathname}));
var t=f.querySelector('[name="thank_you_url"]');if(t)t.value=location.href;
f.setAttribute('target','rh-arc-sink');f.setAttribute('data-sent',d.email);f.submit()}catch(e){}}
window.rhArcLead=window.rhArcLead||lead;
[4000,9000,15000].forEach(function(t){setTimeout(function(){if(document.querySelector('.rh-mc'))document.querySelectorAll('.rhr-end .rh-mck').forEach(function(x){x.remove()})},t)});
function masterclass(){
var end=document.querySelector('.rhr-end');if(!end||end.querySelector('.rh-mck'))return;
if(document.querySelector('.rh-mc'))return;
var kb=end.querySelector('.rhr-kb');if(!kb)return;
if(/masterclass/i.test(kb.textContent))return;
var mcA=document.querySelector('a.rh-mc-b')||document.querySelector('a[href*="/masterclass"]');
var href=mcA?mcA.getAttribute('href'):'/masterclass';
var mcH=document.querySelector('.rh-mc-h');var title=mcH?mcH.textContent.trim():(EN?'Hospitality Management Masterclass':'Gastronomie Management Masterclass');
var img=document.querySelector('.rh-mc-img');var bg=img?getComputedStyle(img).backgroundImage:'';
var k=kb.cloneNode(true);k.classList.add('rh-mck');
var bt=k.querySelector('b');if(bt)bt.textContent=title;
var p=k.querySelector('p');if(p)p.textContent=EN?'Everything in one place: costing and key figures, leadership and team, menu, purchasing and processes.':'Alles an einem Ort: Kalkulation und Kennzahlen, F\u00fchrung und Team, Speisekarte, Einkauf und Abl\u00e4ufe.';
var a=k.querySelector('a');if(a){a.setAttribute('href',href);a.textContent=EN?'Discover the Masterclass':'Masterclass entdecken'}
var src=k.querySelector('.rhr-src');if(src)src.textContent=EN?'The complete programme':'Das Komplettpaket';
if(bg&&bg!=='none'){var i=document.createElement('div');i.className='rh-mck-i';i.style.backgroundImage=bg;k.insertBefore(i,k.firstChild)}
kb.parentNode.insertBefore(k,kb.nextSibling);
}
function go(n){var b=body();
if(!b||(!window.__rhPodDone&&!document.querySelector('.rhpk')&&n<60)||(!document.querySelector('.rhr-end')&&n<30)){setTimeout(function(){go(n+1)},250);return}
addCss();try{arcade(b)}catch(e){}try{masterclass()}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){go(0)});else go(0);
})();
