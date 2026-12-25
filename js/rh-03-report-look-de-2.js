
(function(){var P=location.pathname.replace(/\/$/,'').replace(/^\/blog\/en-/,'/blog/');
if(P=='/masterclass-geschenk'){(function(){
var CODE=(new URLSearchParams(location.search).get('code')||'').replace(/[^A-Za-z0-9-]/g,'').toUpperCase(),SC='https://kajabi-storefronts-production.kajabi-cdn.com/kajabi-storefronts-production/file-uploads/sites/2148578018/images/f88a1fd-0dfa-53f3-8fe4-a660d0502c82_rh-xmas-szene.png';
function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var d={};try{d=JSON.parse(localStorage.getItem('rh_gift')||'{}')}catch(e){}
var css="@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=Lora:ital@0;1&display=swap');"
+"#rh-gift{max-width:1123px;margin:0 auto}.gc{width:297mm;height:210mm;display:flex;background:#f5f1e9;color:#111423;font-family:Inter,Arial,sans-serif;box-shadow:0 30px 60px -30px rgba(14,19,43,.45);border-radius:6px;overflow:hidden;transform-origin:top left}"
+".gc *{box-sizing:border-box}.gc .l{width:118mm;background:#0e132b;color:#fff;padding:16mm 16mm 0;position:relative;overflow:hidden}.gc .br{font-weight:800;font-size:11pt;margin-bottom:9mm}.gc .br span{color:#dd0004}"
+".gc .ey{font-size:8.5pt;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#ff6b6e;margin:0 0 6mm}.gc h2{font-size:32pt;line-height:1.02;letter-spacing:-.02em;font-weight:800;margin:0 0 6mm;color:#fff}"
+".gc .l p{font-family:Lora,Georgia,serif;font-size:11.5pt;line-height:1.5;color:#d8dbe6;margin:0;max-width:84mm}.gc .va{position:absolute;right:14mm;top:15mm;text-align:right;font-size:9pt;color:#c0c3cf}.gc .va b{display:block;font-size:20pt;color:#fff;font-weight:800}"
+".gc .sc{position:absolute;left:0;right:0;bottom:0;width:100%;display:block}.gc .r{flex:1;padding:16mm 18mm 12mm;display:flex;flex-direction:column}.gc .xm{font-family:Lora,Georgia,serif;font-style:italic;font-size:20pt;color:#0e132b;margin:0 0 6mm}.gc .xm span{color:#dd0004}"
+".gc .lb{font-size:8.5pt;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#dd0004;margin:0 0 2mm}.gc .ln{border-bottom:1.2px solid #111423;min-height:10mm;margin-bottom:6mm;font-family:Lora,Georgia,serif;font-size:14pt;padding-top:1mm;outline:none}"
+".gc .ms{border:1.2px solid #d9d2c4;border-radius:4mm;height:32mm;margin-bottom:7mm;padding:4mm 5mm;font-family:Lora,Georgia,serif;font-size:12pt;color:#3b3a37;background:#fff;outline:none;overflow:hidden}"
+".gc .co{display:flex;align-items:center;gap:7mm;background:#fff;border-radius:4mm;padding:5mm 6mm;margin-bottom:6mm}.gc .co .c{white-space:nowrap;min-width:52mm;outline:none;font-size:15pt;font-weight:800;letter-spacing:.06em;border:2px dashed #dd0004;border-radius:3mm;padding:2mm 4mm}.gc .co .t{font-size:9pt;line-height:1.45;color:#2b2a28}"
+".gc .ft{margin-top:auto;font-size:8pt;color:#8a867e}.rh-gift-bar{display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin:0 0 20px}.rh-gift-bar button{background:#dd0004;color:#fff;border:0;border-radius:8px;padding:14px 22px;font:700 16px Inter,Arial,sans-serif;cursor:pointer}.rh-gift-bar span{font:15px Inter,Arial,sans-serif;color:#5e5b55}"
+".gc [contenteditable]:empty:before{content:attr(data-ph);color:#b3ab9d}"
+"@media print{@page{size:A4 landscape;margin:0}body *{visibility:hidden}#rh-gift,#rh-gift *{visibility:visible}#rh-gift{position:fixed;left:0;top:0}.rh-gift-bar{display:none}.gc{box-shadow:none;border-radius:0;transform:none!important}.gc,.gc *{-webkit-print-color-adjust:exact;print-color-adjust:exact}}";
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function go(){var box=document.getElementById('rh-gift');if(!box)return;
box.innerHTML='<div class="rh-gift-bar"><button type="button" id="rh-gift-print">Als PDF speichern oder drucken</button><span>Namen, Nachricht und deinen Code aus der E-Mail trägst du direkt im Gutschein ein.</span></div>'
+'<div class="gc"><div class="l"><div class="br">Restaurant <span>Hero</span></div><div class="ey">Geschenkgutschein · Weihnachten</div><h2>Die Restaurant Hero Masterclass</h2><p>Zahlen, Team, Küche und Service in einem Kurs. Für alle, die ihren Betrieb mit klarem Kopf führen wollen.</p><img class="sc" src="'+SC+'" alt=""></div>'
+'<div class="r"><div class="xm">Frohe Weihnachten<span>.</span></div><div class="lb">Für</div><div class="ln" contenteditable="true" data-ph="Name der beschenkten Person">'+esc(d.fuer)+'</div><div class="lb">Von</div><div class="ln" contenteditable="true" data-ph="Dein Name">'+esc(d.von)+'</div>'
+'<div class="lb">Deine Nachricht</div><div class="ms" contenteditable="true" data-ph="Deine persönliche Nachricht">'+esc(d.msg)+'</div>'
+'<div class="co"><div class="c" contenteditable="true" data-ph="Code aus der E-Mail">'+CODE+'</div><div class="t"><b>So löst du den Gutschein ein:</b><br>restauranthero.de/masterclass-einloesen öffnen, Code eingeben und direkt mit der Masterclass starten.</div></div>'
+'<div class="ft">Gültig drei Jahre ab Kauf. Keine Barauszahlung. Restaurant Hero, restauranthero.de, hi@restauranthero.de</div></div></div>';
function fit(){var g=box.querySelector('.gc'),w=box.clientWidth,f=Math.min(1,w/g.offsetWidth);g.style.transform='scale('+f+')';box.style.height=(g.offsetHeight*f+80)+'px'}
fit();window.addEventListener('resize',fit);
document.getElementById('rh-gift-print').addEventListener('click',function(){var g=box.querySelector('.gc');g.style.transform='none';setTimeout(function(){window.print();fit()},50)});
try{window.posthog&&posthog.capture('rh_geschenk_danke')}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
}
if(P=='/masterclass-einloesen'){(function(){function go(){var b=document.getElementById('rh-einl');if(!b)return;b.innerHTML='<form id="rh-einl-f" style="display:flex;gap:10px;flex-wrap:wrap;margin-top:8px"><input id="rh-einl-c" placeholder="Dein Gutscheincode" required style="flex:1;min-width:220px;padding:14px 16px;border:1.5px solid #d9d2c4;border-radius:8px;font:600 16px Inter,Arial,sans-serif;letter-spacing:.04em;text-transform:uppercase"><button style="background:#dd0004;color:#fff;border:0;border-radius:8px;padding:14px 22px;font:700 16px Inter,Arial,sans-serif;cursor:pointer">Gutschein einlösen</button></form>';
document.getElementById('rh-einl-f').addEventListener('submit',function(e){e.preventDefault();var c=document.getElementById('rh-einl-c').value.trim().toUpperCase().replace(/\s+/g,'');if(!c)return;try{window.posthog&&posthog.capture('rh_geschenk_einloesen')}catch(er){}location.href='/offers/2qUdt8b3/checkout?coupon_code='+encodeURIComponent(c)})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()})();
}
if(P=='/masterclass-verschenken'){(function(){var q=new URLSearchParams(location.search);
if(q.get('kasse')){var z='';try{z=(JSON.parse(localStorage.getItem('rh_gift')||'{}').z)||''}catch(e){}
var u=z=='raten'?'/offers/x6zEaoBe/checkout':'/offers/x6zEaoBe/checkout';
document.documentElement.style.visibility='hidden';location.replace(u);return}
function bind(){var f=document.querySelector('form[action*="form_submissions"]');if(!f)return;
var st=document.createElement('style');st.textContent=".rh-zw{border:0;margin:6px 0 4px;padding:0;font-family:Inter,Arial,sans-serif}.rh-zw legend{font-size:13px;font-weight:700;color:#111423;margin-bottom:8px}.rh-zw label{display:flex!important;width:100%;align-items:center;gap:10px;border:1.5px solid #e2ddd3;border-radius:8px;padding:11px 12px;margin-bottom:8px;cursor:pointer;font-size:15px;color:#111423}.rh-zw label:has(input:checked){border-color:#0e132b;background:#f5f1e9}.rh-zw input{accent-color:#dd0004}.rh-zw b{margin:0 2px}.rh-zw small{margin-left:auto!important;padding-left:12px;color:#5e5b55;font-size:13px}";document.head.appendChild(st);
var fs=document.createElement('fieldset');fs.className='rh-zw';fs.style.display='none';fs.innerHTML='<legend>Zahlweise</legend><label><input type="radio" name="rh_zw" value="einmal" checked> Einmalig <b>599&nbsp;€</b><small>PayPal oder Karte</small></label>';
var b=f.querySelector('button[type=submit],input[type=submit],button');if(b&&b.parentNode)b.parentNode.insertBefore(fs,b);else f.appendChild(fs);
f.addEventListener('submit',function(){try{var g=function(n){var e=f.querySelector('[name="form_submission['+n+']"]');return e?e.value.trim():''};var zz=(f.querySelector('input[name=rh_zw]:checked')||{}).value||'einmal';localStorage.setItem('rh_gift',JSON.stringify({von:g('name'),fuer:g('custom_8'),msg:g('custom_9'),z:zz,t:Date.now()}));window.posthog&&posthog.capture('rh_geschenk_formular',{zahlweise:zz})}catch(e){}},true)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bind);else bind()})();}
(function(){if(new Date()>new Date('2026-12-25T00:00:00+01:00'))return;if(/^\/(masterclass-verschenken|masterclass-geschenk|masterclass-einloesen|offers|login|library|members)/.test(P))return;
function go(){if(document.getElementById('rh-xb')||!document.body)return;
var tree='<svg width="18" height="20" viewBox="0 0 18 20" aria-hidden="true"><path d="M9 0l2 3h-1.4l3 4h-1.6l3.5 5h-2l3.5 5H2l3.5-5h-2L7 7H5.4l3-4H7z" fill="#a9b6d8"/><rect x="7.5" y="17" width="3" height="3" fill="#b9574b"/><circle cx="9" cy="1.5" r="1.6" fill="#dd0004"/></svg>';
var gift='<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><rect x="1" y="6" width="16" height="11" rx="1.5" fill="#dd0004"/><rect x="0" y="4" width="18" height="4" rx="1" fill="#e3a093"/><rect x="8" y="4" width="2" height="13" fill="#f5f1e9"/><path d="M9 4C7 0 3 1 5 4M9 4c2-4 6-3 4 0" fill="none" stroke="#f5f1e9" stroke-width="1.6"/></svg>';
var item='<span class="i">'+tree+'<b>Frohe Weihnachten</b><i>·</i>'+gift+'Freude schenken, die im Betrieb weiterwirkt<i>·</i><u>Gutschein verschenken →</u></span>';
var css="body{padding-top:38px!important}#rh-xb{position:fixed;left:0;right:0;top:0;height:38px;display:block;background:#0e132b;color:#f5f1e9;overflow:hidden;white-space:nowrap;font:600 14px/1 Inter,Arial,sans-serif;text-decoration:none!important;z-index:2147483000;border-bottom:1px solid #1e2543}#rh-xb .t{display:inline-flex;animation:rhxb 40s linear infinite;height:38px;align-items:center}#rh-xb:hover .t{animation-play-state:paused}#rh-xb .i{display:inline-flex;align-items:center;gap:10px;padding-right:46px;color:#f5f1e9}#rh-xb b{font-family:Lora,Georgia,serif;font-style:italic;font-weight:400;font-size:15px;color:#f5f1e9}#rh-xb i{color:#e3a093;font-style:normal}#rh-xb u{text-decoration:none;color:#fff;background:#dd0004;border-radius:999px;padding:5px 12px}header.header--overlay,header.header--fixed{top:38px!important}@keyframes rhxb{from{transform:translateX(0)}to{transform:translateX(-50%)}}@media (prefers-reduced-motion:reduce){#rh-xb .t{animation:none}}";
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var a=document.createElement('a');a.id='rh-xb';a.href='/masterclass-verschenken';a.setAttribute('aria-label','Freude schenken: die Restaurant Hero Masterclass als Gutschein');
var s='';for(var k=0;k<6;k++)s+=item;a.innerHTML='<span class="t">'+s+s+'</span>';
a.addEventListener('click',function(){try{window.posthog&&posthog.capture('rh_weihnachtsbanner_klick',{seite:P})}catch(e){}});
document.body.insertBefore(a,document.body.firstChild)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()})();
})();
