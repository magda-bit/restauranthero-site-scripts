
(function(){
/* RH FAQ wie Startseite (18.12.2026): FAQ ueberall in Typo und Design wie auf der Startseite */
if(window.__rhFaq)return;window.__rhFaq=1;
var css=''
+'.rhfq-list{display:flex;flex-direction:column;gap:32px!important;margin:24px 0 8px!important;padding:0!important;list-style:none}'
+'.rhfq-item{border-radius:8px!important;padding:18px 22px!important;border:1px solid rgba(14,19,43,.08)!important;background:#fff!important;box-shadow:none!important;margin:0!important}'
+'.rhfq-white .rhfq-item{background:#F5F1EA!important;border-color:rgba(14,19,43,.06)!important}'
+'.rhfq-dark .rhfq-item{background:rgb(30,37,67)!important;border-color:rgba(255,255,255,.06)!important}'
+'.rhfq-q{display:flex!important;align-items:center;justify-content:space-between;gap:16px;width:100%;cursor:pointer;list-style:none;background:none!important;border:0!important;padding:0!important;margin:0!important;text-align:left;color:#0E132B!important}'
+'.rhfq-q::-webkit-details-marker{display:none}.rhfq-q::marker{content:""}'
+'.rhfq-dark .rhfq-q{color:#fff!important}'
+'html body .rhfq-list .rhfq-q .rhfq-t,html body .rhfq-list .rhfq-q h2,html body .rhfq-list .rhfq-q h3,html body .rhfq-list .rhfq-q h4,html body .rhfq-list .rhfq-q h5,html body .rhfq-list .rhfq-q span:not(.rhfq-c){font:500 15px/18px Inter,Arial,sans-serif!important;letter-spacing:0!important;margin:0!important;color:inherit!important;text-transform:none!important}'
+'.rhfq-q svg{display:none!important}.rhfq-q::after,.rhfq-q::before{display:none!important;content:none!important}'
+'.rhfq-c{flex:0 0 auto;width:9px;height:9px;border-right:2px solid #DD0004;border-bottom:2px solid #DD0004;transform:rotate(-45deg);transition:transform .2s;margin-right:4px}'
+'.rhfq-item.rhfq-open .rhfq-c,.rhfq-item[open] .rhfq-c{transform:rotate(45deg)}'
+'.rhfq-a{display:none;padding-top:12px!important}'
+'.rhfq-item.rhfq-open .rhfq-a,.rhfq-item[open] .rhfq-a{display:block}'
+'html body .rhfq-list .rhfq-a,html body .rhfq-list .rhfq-a p,html body .rhfq-list .rhfq-a li{font:400 16px/1.55 Inter,Arial,sans-serif!important;color:#3D4152!important;margin:0 0 8px!important}'
+'html body .rhfq-dark .rhfq-a,html body .rhfq-dark .rhfq-a p,html body .rhfq-dark .rhfq-a li{color:#fff!important}'
+'.rhfq-a > :last-child{margin-bottom:0!important}'
+'details.rhfq-item > :not(summary){padding:12px 0 0!important;margin:0!important;background:none!important;border:0!important}'+'details.rhfq-item > :not(summary),details.rhfq-item > :not(summary) p,details.rhfq-item > :not(summary) li{font:400 16px/1.55 Inter,Arial,sans-serif!important;color:#3D4152!important}'+'.rhfq-dark details.rhfq-item > :not(summary),.rhfq-dark details.rhfq-item > :not(summary) p{color:#fff!important}'+'details.rhfq-item > :not(summary) > *{padding-bottom:0!important;margin-bottom:0!important}'+'.rhfq-wrap{background:none!important;box-shadow:none!important;border:0!important;padding:0!important;margin:0!important;border-radius:0!important}'
+'@media(max-width:767px){.rhfq-list{gap:20px}.rhfq-item{padding:16px 18px!important}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var RE=/^(FAQ|H(ä|ae)ufige Fragen|H(ä|ae)ufig gestellte|Frequently asked|Common questions|Fragen und Antworten)/i;
function lum(el){for(var e=el;e&&e!==document.documentElement;e=e.parentElement){var c=getComputedStyle(e).backgroundColor,m=c.match(/[\d.]+/g);if(m&&(m.length<4||+m[3]>0.5)){return (0.2126*m[0]+0.7152*m[1]+0.0722*m[2])/255}}return 1}
function chev(){var s=document.createElement('span');s.className='rhfq-c';s.setAttribute('aria-hidden','true');return s}
function dark(box){var l=lum(box);if(l<0.3)box.classList.add('rhfq-dark');else if(l>0.98)box.classList.add('rhfq-white')}
/* 1) details/summary (z. B. Fuer Teams) */
function doDetails(){var ds=[].slice.call(document.querySelectorAll('details:not(.rhfq-item)'));ds.forEach(function(d){if(d.closest('.rhr-poll,.rhr-chk,nav,header,footer'))return;var s=d.querySelector('summary');if(!s)return;var p=d.parentElement;while(p&&p!==document.body&&p.querySelectorAll('details').length<2){p.classList.add('rhfq-wrap');p=p.parentElement}if(!p||p===document.body)p=d.parentElement;if(!p.classList.contains('rhfq-list')){p.classList.add('rhfq-list');dark(p)}d.classList.add('rhfq-item');s.classList.add('rhfq-q');if(!s.querySelector('.rhfq-c'))s.appendChild(chev())})}
/* 2) Kajabi-Accordions ausserhalb der Startseite */
function doAcc(){if(document.querySelector('.logo__image--light')&&/^\/(en\/?)?$/.test(location.pathname))return;[].slice.call(document.querySelectorAll('.accordion:not(.rhfq-done)')).forEach(function(a){a.classList.add('rhfq-done');var blk=a.closest('.block')||a;blk.classList.add('rhfq-item');var row=blk.parentElement&&blk.parentElement.parentElement;if(row){row.classList.add('rhfq-list');dark(row)}var t=a.querySelector('.accordion-title');if(t){t.classList.add('rhfq-q');if(!t.querySelector('.rhfq-c')){[].slice.call(t.querySelectorAll('i,svg,img,.accordion-icon')).forEach(function(i){i.style.display='none'});t.appendChild(chev())}t.addEventListener('click',function(){setTimeout(function(){blk.classList.toggle('rhfq-open',!t.classList.contains('collapsed'))},30)})}})}
/* 3) FAQ als Ueberschrift plus Fragen (h3/h4) und Antworten im Text */
function doText(){[].slice.call(document.querySelectorAll('h2:not(.rhfq-h),h3:not(.rhfq-h)')).forEach(function(h){if(!RE.test(h.textContent.trim()))return;if(h.closest('.rhfq-list,header,footer,nav'))return;h.classList.add('rhfq-h');var lvl=+h.tagName[1],qs=[],e=h.nextElementSibling;
while(e){var tn=e.tagName;if(/^H[1-6]$/.test(tn)&&+tn[1]<=lvl)break;if(/^H[3-6]$/.test(tn)){if(e.textContent.trim())qs.push({q:e,a:[]})}else if(qs.length){if(/^(P|UL|OL|TABLE|BLOCKQUOTE)$/.test(tn)&&!e.className){qs[qs.length-1].a.push(e)}else break}e=e.nextElementSibling}
if(qs.length<2)return;var list=document.createElement('div');list.className='rhfq-list';qs[0].q.parentNode.insertBefore(list,qs[0].q);
qs.forEach(function(x){var it=document.createElement('div');it.className='rhfq-item';var b=document.createElement('div');b.className='rhfq-q';b.setAttribute('role','button');b.setAttribute('tabindex','0');x.q.classList.add('rhfq-t');x.q.classList.remove('rh-faq-q');b.appendChild(x.q);b.appendChild(chev());var a=document.createElement('div');a.className='rhfq-a';x.a.forEach(function(n){a.appendChild(n)});it.appendChild(b);it.appendChild(a);list.appendChild(it);function tg(){it.classList.toggle('rhfq-open');b.setAttribute('aria-expanded',it.classList.contains('rhfq-open'))}b.addEventListener('click',tg);b.addEventListener('keydown',function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();tg()}})});
[].slice.call(list.parentNode.children).forEach(function(n){if(/^H[3-6]$/.test(n.tagName)&&!n.textContent.trim()&&n.compareDocumentPosition(list)&Node.DOCUMENT_POSITION_PRECEDING)n.style.display='none'});dark(list)})}
function run(){try{doDetails();doAcc();doText()}catch(err){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
window.addEventListener('load',function(){run();setTimeout(run,1500);setTimeout(run,4000)});
})();
