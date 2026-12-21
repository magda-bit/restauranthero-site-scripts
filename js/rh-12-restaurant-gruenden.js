/* rh-12: Kurs "Restaurant-Gründung mit Plan" auf der ganzen Website einbinden.
   1) Kurskachel in jedem Kurs-Kachelbereich (Blog, Wissensseiten, Übersichten)
   2) Textlink im Artikel auf allen Gründungsthemen */
(function () {
  try {
    var P = location.pathname.replace(/\/$/, '') || '/';
    if (/^\/(en\/|en-|en$|blog\/en-)/.test(P)) return;
    if (/^\/(offers|checkout|library|login|resource_redirect|restaurant-gruenden-kurs)/.test(P)) return;
    var URL = '/restaurant-gruenden-kurs';
    var IMG = 'https://kajabi-storefronts-production.kajabi-cdn.com/kajabi-storefronts-production/file-uploads/sites/2148578018/images/e5ce3-51db-6805-ec25-47b38f27230c_ChatGPT_Image_22._Apr._2026_12_12_58.png';
    var COURSE = /\/(masterclass|business-basics-kurs|winning-teams-leadership|selbstmanagement-kurs|marketing-mitarbeiterfuehrung-kurs|kitchen-kickstarter-kurs|profitgamechangerkurs|menu-gamechanger-programm|onlinekurs-franchising-in-der-gastronomie|service-excellence-gastronomie-kurs)\/?(\?|#|$)/;

    /* Gründungsthemen: Textlink im Artikel */
    var GRU = {
      '/gastronomie-gruendung': 'Restaurant-Gründung mit Plan',
      '/restaurant-eroeffnen': 'Restaurant-Gründung mit Plan',
      '/businessplan-gastronomie': 'Restaurant-Gründung mit Plan',
      '/standortanalyse-gastronomie': 'Restaurant-Gründung mit Plan',
      '/wissen/pop-up-restaurant': 'Restaurant-Gründung mit Plan',
      '/blog/restaurant-eroeffnen-schritt-fuer-schritt-praxisanleitung': 'Restaurant-Gründung mit Plan',
      '/blog/restaurant-eroeffnen-kosten': 'Restaurant-Gründung mit Plan',
      '/blog/restaurant-eroffnen-die-wichtigsten-tipps-fur-deinen-erfolgreichen-start': 'Restaurant-Gründung mit Plan',
      '/blog/restaurant-gruenden-voraussetzungen': 'Restaurant-Gründung mit Plan',
      '/blog/gastronomie-gruenden-fehler': 'Restaurant-Gründung mit Plan',
      '/blog/restaurant-konzept-entwickeln-die-grundlage-fur-eine-erfolgreiche-gastronomiegrundung': 'Restaurant-Gründung mit Plan',
      '/blog/businessplan-gastronomie-die-wichtigsten-bausteine-einfach-erklart': 'Restaurant-Gründung mit Plan',
      '/blog/lohnt-sich-ein-restaurant': 'Restaurant-Gründung mit Plan',
      '/blog/liquiditatsplanung-im-restaurant-so-behaltst-du-dein-geld-im-blick': 'Restaurant-Gründung mit Plan',
      '/blog/pop-up-restaurant-eroeffnen': 'Restaurant-Gründung mit Plan',
      '/blog/food-startup-grunden-was-christin-siegemund-im-foodlab-uber-erfolgreiche-grundungen-gelernt-hat': 'Restaurant-Gründung mit Plan',
      '/blog/gazzo-pizza-gruendung-mikael-andersen': 'Restaurant-Gründung mit Plan',
      '/blog/quereinstieg-hotel-gruendung-florian-zibert': 'Restaurant-Gründung mit Plan',
      '/blog/restaurantkonzept-unternehmertum-cookie-gindullis': 'Restaurant-Gründung mit Plan'
    };
    var isGru = Object.prototype.hasOwnProperty.call(GRU, P);

    function css() {
      if (document.getElementById('rh12css')) return;
      var s = document.createElement('style');
      s.id = 'rh12css';
      s.textContent = '.rh12-tip{margin:26px 0;padding:18px 20px;border-radius:12px;background:#E6EAF4;color:#0E132B;font-size:16px;line-height:1.55}' +
        '.rh12-tip b{display:block;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#A80003;margin-bottom:6px}' +
        '.rh12-tip a{color:#0E132B;font-weight:700;text-decoration:underline}';
      document.head.appendChild(s);
    }

    /* 1) Kachel: in jeden Kachelbereich mit Kurskarten einen Klon für den neuen Kurs setzen */
    function cards() {
      var all = document.querySelectorAll('.block-type--card');
      var groups = [];
      [].forEach.call(all, function (c) {
        var a = c.querySelector('a[href]');
        if (!a || !COURSE.test(a.getAttribute('href'))) return;
        var g = c.parentElement;
        if (groups.indexOf(g) < 0) groups.push(g);
      });
      groups.forEach(function (g) {
        if (g.querySelector('a[href*="restaurant-gruenden-kurs"]') || g.getAttribute('data-rh12')) return;
        g.setAttribute('data-rh12', '1');
        var src = null;
        [].forEach.call(g.children, function (c) {
          if (!src && c.classList.contains('block-type--card') && c.querySelector('.card__image')) src = c;
        });
        if (!src) return;
        var n = src.cloneNode(true);
        n.id = 'block-rh12-gruenden';
        var st = n.querySelector('style');
        if (st) st.textContent = st.textContent.split('#' + src.id).join('#block-rh12-gruenden');
        [].forEach.call(n.querySelectorAll('a[href]'), function (a) { a.setAttribute('href', URL); a.removeAttribute('target'); });
        var img = n.querySelector('img.card__image');
        if (img) {
          var sib = src.querySelector('img.card__image');
          var r = sib && sib.naturalWidth ? sib.naturalWidth / sib.naturalHeight : 0;
          if (!r && sib) { var bb = sib.getBoundingClientRect(); r = bb.height ? bb.width / bb.height : 0; }
          img.src = IMG; img.removeAttribute('srcset'); img.alt = 'Kurs Restaurant-Gründung mit Plan';
          img.style.width = '100%'; img.style.objectFit = 'cover'; img.style.aspectRatio = String(r || 1.6);
          img.style.objectPosition = '100% 50%'; img.style.transform = 'scaleX(-1)';
          try { if (CSS.supports('object-view-box', 'inset(0)')) { img.style.objectViewBox = 'inset(8% 0% 0% 22%)'; img.style.objectPosition = '50% 50%'; } } catch (e) {}
        }
        var tx = n.querySelector('.card__text');
        if (tx) tx.innerHTML = '<h4><span style="color:#ecf0f1;"><strong>Restaurant-Gründung mit Plan</strong></span></h4>' +
          '<p>Online-Kurs</p><ul>' +
          '<li>Von der Idee bis zur Eröffnung in zwölf Wochen</li>' +
          '<li>Konzept, Businessplan, Speisekarte, Team und Service Schritt für Schritt</li>' +
          '<li>Zu jedem Modul eine Aufgabe für deinen Gründungsordner</li></ul>';
        var ft = n.querySelector('.card__footer');
        if (ft) ft.textContent = '599 €';
        var btn = n.querySelector('.card__button');
        if (btn) btn.innerHTML = 'Jetzt starten   <i class="fa fa-arrow-right" aria-hidden="true"></i>';
        var first = g.querySelector('.block-type--card');
        if (isGru && first) g.insertBefore(n, first); else g.appendChild(n);
      });
    }

    /* 2) Textlink im Artikel auf Gründungsthemen */
    function tip() {
      if (!isGru || document.querySelector('.rh12-tip')) return;
      var body = document.querySelector('.rhr-body') || document.querySelector('.blog-post-body__content') || document.querySelector('main');
      if (!body) return;
      var ps = [].filter.call(body.querySelectorAll('p'), function (p) {
        return p.textContent.trim().length > 80 && !p.closest('.rh12-tip,.card,[class*="rh-mc"],[class*="rhr-box"],aside,details,figure');
      });
      if (ps.length < 2) return;
      var at = ps[Math.min(3, ps.length - 1)];
      css();
      var d = document.createElement('div');
      d.className = 'rh12-tip';
      d.innerHTML = '<b>Gründung mit Plan</b>Du willst nicht nur lesen, sondern Schritt für Schritt gründen? Mit dem Online-Kurs <a href="' + URL + '?utm_source=site&utm_medium=textlink&utm_campaign=rg">' + GRU[P] + '</a> gehst du in zwölf Wochen von der Idee bis zur Eröffnung, mit Aufgaben für deinen Gründungsordner.';
      at.parentNode.insertBefore(d, at.nextSibling);
    }

    function run() { try { cards(); tip(); } catch (e) {} }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
    setTimeout(run, 1500);
    setTimeout(run, 4000);
  } catch (e) {}
})();
