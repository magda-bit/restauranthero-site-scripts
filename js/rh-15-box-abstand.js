/* rh-15: Regel Restaurant Hero – nie zwei Boxen direkt hintereinander, immer Text dazwischen (24./25.12.2026) */
(function(){
  if(window.__rhBoxAbstand)return;window.__rhBoxAbstand=1;
  if(!/^\/blog\/./.test(location.pathname))return;
  var TXT=/^(P|UL|OL|H2|H3|H4|BLOCKQUOTE|TABLE)$/;
  function body(){return document.querySelector('.rhr-body')||document.querySelector('.blog-post-body');}
  function vis(e){var s=getComputedStyle(e);return s.display!=='none'&&s.visibility!=='hidden'&&e.offsetHeight>0;}
  function isFaq(e){return /(^|\s)rhfq/.test(e.className||'')||!!(e.querySelector&&e.querySelector('[class*="rhfq"]'));}
  function isBox(e){return !!e&&/^(DIV|ASIDE|FIGURE|SECTION|IFRAME|FORM)$/.test(e.tagName)&&vis(e)&&!isFaq(e);}
  function isTxt(e){return !!e&&TXT.test(e.tagName)&&vis(e)&&!isFaq(e)&&(e.textContent||'').trim().length>0;}
  function kidsOf(b){return [].slice.call(b.children).filter(function(e){return vis(e);});}
  function isHead(e){return e&&/^H[2-4]$/.test(e.tagName);}
  /* Ziel: Stelle zwischen zwei Textelementen, nicht direkt nach einer Überschrift */
  function okSlot(k,j){var a=k[j-1],c=k[j];return isTxt(a)&&isTxt(c)&&!isHead(a);}
  function fix(){
    var b=body();if(!b)return 0;var moved=0;
    for(var round=0;round<12;round++){
      var k=kidsOf(b),pair=-1;
      for(var i=1;i<k.length;i++){if(isBox(k[i])&&isBox(k[i-1])){pair=i;break;}}
      if(pair<0)break;
      var B=k[pair],dest=-1;
      /* zuerst weiter unten eine freie Textstelle suchen, dann weiter oben */
      for(var j=pair+2;j<k.length;j++){if(okSlot(k,j)){dest=j;break;}}
      if(dest<0){for(var j2=pair-2;j2>=2;j2--){if(okSlot(k,j2)){dest=j2;break;}}}
      if(dest<0){
        /* kein Platz: zweite Box ans Ende des letzten Absatzblocks davor setzen geht nicht, dann aufhören */
        break;
      }
      b.insertBefore(B,k[dest]);moved++;
    }
    return moved;
  }
  var last=0,stable=0,t0=Date.now();
  function tick(){
    var b=body();if(!b){if(Date.now()-t0<15000)setTimeout(tick,400);return;}
    var n=b.children.length;
    if(n===last)stable++;else{stable=0;last=n;}
    /* warten, bis die anderen Skripte (Report-Look, Podcast-Kachel, Spiel, Masterclass) fertig eingefügt haben */
    if(stable>=4||Date.now()-t0>12000){var m=fix();window.__rhBoxMoved=m;
      /* ein zweiter Durchlauf, falls später noch etwas eingefügt wird */
      setTimeout(function(){window.__rhBoxMoved2=fix();window.__rhBoxDone=1;},2500);return;}
    setTimeout(tick,400);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(tick,800);});else setTimeout(tick,800);
})();
