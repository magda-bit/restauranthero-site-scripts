(function(){
/* RH Podcast-Kachel im Blog (23.12.2026): Blogartikel, die genau eine Podcast-Folge verlinken,
   zeigen vor dem Fazit die Kachel dieser Folge wie auf der Podcast-Seite (Cover, Titel, Text, Dauer, Zum Podcast). */
if(window.__rhPodKachel)return;window.__rhPodKachel=1;
var m=location.pathname.match(/^\/blog\/([^\/]+)\/?$/);if(!m)return;
var EN=/^en-/.test(m[1]);var LIST=EN?'/en/podcast':'/PodcastErfolgreichinderGastronomie';
var css=''
+'.rhpk{display:grid;grid-template-columns:280px 1fr;align-items:stretch;min-height:280px;background:rgb(30,37,67)!important;border-radius:16px!important;overflow:hidden;margin:48px 0!important;box-shadow:0 10px 30px rgba(14,19,43,.18);text-decoration:none!important}'
+'.rhpk-img{display:block;line-height:0}.rhpk-img img{width:100%!important;height:100%!important;min-height:280px;object-fit:cover;object-position:left center;display:block;margin:0!important;border-radius:0!important;max-width:none!important}'
+'.rhpk-body{position:relative;padding:26px 28px 24px!important;display:flex;flex-direction:column;justify-content:center;gap:12px}'
+'html body .rhpk .rhpk-dur{position:absolute;top:22px;right:26px;margin:0!important;font:400 12px/1.3 "The Season Regular",Inter,Arial,sans-serif!important;color:#fff!important;letter-spacing:0!important}'
+'html body .rhpk .rhpk-t{margin:12px 0 0!important;font:700 20px/1.25 "FKGrotesk Bold",Inter,Arial,sans-serif!important;color:#fff!important;letter-spacing:0!important;text-transform:none!important;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}'
+'html body .rhpk .rhpk-p{margin:0!important;font:400 15px/1.55 "The Season Regular",Inter,Arial,sans-serif!important;color:#fff!important;letter-spacing:0!important;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}'
+'html body .rhpk a.rhpk-btn{align-self:flex-start;margin:6px 0 0!important;font:400 18px/1.2 "The Season Regular",Inter,Arial,sans-serif!important;color:#DD0004!important;text-decoration:none!important;border:0!important;background:none!important;padding:0!important}'
+'html body .rhpk a.rhpk-btn:hover{text-decoration:underline!important}'
+'@media(max-width:700px){.rhpk{grid-template-columns:1fr}.rhpk-img img{aspect-ratio:1/1;min-height:0;object-position:center}.rhpk-body{padding:24px 22px!important}html body .rhpk .rhpk-dur{position:static}html body .rhpk .rhpk-t{margin:0!important;font-size:21px!important}}';
function rhSlot(b,el,target,avoid){
var kids=[].slice.call(b.children);
var plain=function(e){return !!e&&/^(P|UL|OL|BLOCKQUOTE)$/.test(e.tagName)&&!e.className&&e.textContent.trim().length>0};
var skip=/^(In diesem Artikel|Das lernst du|Fazit|Weiterf(ü|ue)hrendes|Diese Artikel|H(ä|ae)ufige Fragen|FAQ|In this article|What you|Conclusion|Further|Frequently)/i;
var stop=kids.length;kids.forEach(function(x,i){if(x.tagName==='H2'&&/^\s*(Fazit|Conclusion|H(ä|ae)ufige Fragen|FAQ|Frequently)/i.test(x.textContent)&&i<stop)stop=i});
var bx=[];kids.forEach(function(x,i){if(x.matches&&x.matches(avoid))bx.push(i)});
var firstH2=-1;kids.forEach(function(x,i){if(firstH2<0&&x.tagName==='H2')firstH2=i});
var best=null,bs=1e9;
for(var i=Math.max(2,firstH2+2);i<stop;i++){var x=kids[i];var isH=x.tagName==='H2'&&!skip.test(x.textContent.trim());var isP=plain(x);if(!isH&&!isP)continue;if(!plain(kids[i-1]))continue;if(isP&&!plain(kids[i+1]))continue;
var near=bx.some(function(j){return Math.abs(j-i)<4});if(near)continue;var sc=Math.abs(i-target(kids.length,bx))+(isH?0:4);if(sc<bs){bs=sc;best=x}}
if(!best)return false;best.parentNode.insertBefore(el,best);return true}
function body(){return document.querySelector('.rhr-body')||document.querySelector('.blog-post-body')}
function go(n){var b=body();if(!b){if(n<40)setTimeout(function(){go(n+1)},150);return}
if(b.querySelector('.rhpk'))return;if(!document.querySelector('.rhr-szene,.rhr-poll,.rhr-merk')&&n<25){setTimeout(function(){go(n+1)},200);return}
var ids={};[].slice.call(b.querySelectorAll('a[href*="/podcasts/restaurant-hero/episodes/"]')).forEach(function(a){var x=(a.getAttribute('href')||'').match(/episodes\/(\d+)/);if(x)ids[x[1]]=1});
var keys=[];[].slice.call(b.querySelectorAll('a[href*="/podcasts/restaurant-hero/episodes/"]')).forEach(function(a){var x=(a.getAttribute('href')||'').match(/episodes\/(\d+)/);if(x&&keys.indexOf(x[1])<0)keys.push(x[1])});if(!keys.length){window.__rhPodDone=1;return}var ep=keys[0];
fetch(LIST,{credentials:'same-origin'}).then(function(r){return r.text()}).then(function(h){
var d=new DOMParser().parseFromString(h,'text/html');
var link=[].slice.call(d.querySelectorAll('a[href*="/episodes/'+ep+'"]')).filter(function(a){return a.closest('.card')})[0];if(!link){window.__rhPodDone=1;return}
var card=link.closest('.card');var img=card.querySelector('img');var t=card.querySelector('h3');var p=card.querySelector('.card__text p');
var dur=[].slice.call(card.querySelectorAll('p')).filter(function(x){return /Min\./.test(x.textContent)})[0];
if(!img||!t)return;
var href=link.getAttribute('href')||('/podcasts/restaurant-hero/episodes/'+ep);var btxt=((card.querySelector('.card__button')||{}).textContent||'').trim()||(EN?'Listen now':'Zum Podcast');
if(!document.getElementById('rhpk-css')){var s=document.createElement('style');s.id='rhpk-css';s.textContent=css;document.head.appendChild(s)}
var k=document.createElement('div');k.className='rhpk';
var ia=document.createElement('a');ia.className='rhpk-img';ia.href=href;var im=document.createElement('img');im.src=img.getAttribute('src');im.alt=img.getAttribute('alt')||t.textContent.trim();im.loading='lazy';ia.appendChild(im);
var bd=document.createElement('div');bd.className='rhpk-body';
if(dur){var du=document.createElement('p');du.className='rhpk-dur';du.textContent=dur.textContent.trim();bd.appendChild(du)}
var tt=document.createElement('p');tt.className='rhpk-t';tt.textContent=t.textContent.trim();bd.appendChild(tt);
if(p&&p.textContent.trim()){var pp=document.createElement('p');pp.className='rhpk-p';pp.textContent=p.textContent.trim();bd.appendChild(pp)}
var bt=document.createElement('a');bt.className='rhpk-btn';bt.href=href;bt.textContent=btxt+' \u2192';bd.appendChild(bt);
k.appendChild(ia);k.appendChild(bd);
rhSlot(b,k,function(n){return n*0.3},'.rh-arc,[class^="rhr-"],[class*=" rhr-"],[class^="rh-"]:not(p):not(ul)');window.__rhPodDone=1;
}).catch(function(){window.__rhPodDone=1});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){go(0)});else go(0);
})();
