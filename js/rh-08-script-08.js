
(function () {
  var path = location.pathname;
  var isEnPost = path.indexOf("/blog/en-") === 0;
  var isDeBlog = !isEnPost && (path === "/blog" || path.indexOf("/blog/") === 0);
  if (!isEnPost && !isDeBlog) return;

  if (isDeBlog) {
    /* Deutscher Blog: englische Artikel nicht in Listen und Empfehlungen zeigen */
    var css = document.createElement("style");
    css.textContent = ".blog-listing:has(a[href*='/blog/en-']){display:none !important;}";
    document.head.appendChild(css);
    var hideEn = function () {
      var as = document.querySelectorAll("a[href*='/blog/en-']");
      for (var i = 0; i < as.length; i++) {
        var c = as[i].closest(".blog-listing, .rh-lp-card, li, .card");
        if (c && !c.closest(".blog-post-body__content")) c.style.display = "none";
      }
      var tl = document.querySelectorAll("a[href*='tag=']");
      for (var j = 0; j < tl.length; j++) { var tv = ""; try { tv = new URL(tl[j].href).searchParams.get("tag") || ""; } catch (e) {} if (tv === "en" || tv.indexOf("en-src-") === 0) { var li = tl[j].closest("li") || tl[j]; li.style.display = "none"; } }
    };
    document.addEventListener("DOMContentLoaded", hideEn);
    window.addEventListener("load", hideEn);
    return;
  }

  document.documentElement.setAttribute("lang", "en");
  var css2 = document.createElement("style");
  css2.textContent = ".blog-post-body__media,.blog-post-body__tags,.sidebar__container--left,.sidebar__container--right .sidebar-categories{display:none !important;}";
  document.head.appendChild(css2);

  var T = {
    "Wie können wir dich unterstützen?": "How can we support you?",
    "Ob du selbst wachsen willst oder dein ganzes Team: Wir begleiten Gastronomie und Hotellerie Schritt für Schritt.": "Whether you want to grow yourself or your whole team: we support hospitality businesses step by step.",
    "FÜR DICH": "FOR YOU",
    "Für dich": "For you",
    "Ich will selbst besser werden": "I want to get better myself",
    "Online-Kurse für Inhaberinnen, Inhaber und Führungskräfte. Im eigenen Tempo und direkt im Betrieb umsetzbar.": "Online courses for owners and managers. At your own pace and ready to use in your business.",
    "Oder starte mit dem Komplettpaket, der": "Or start with the complete package, the",
    "Kurse für mich ansehen": "See courses for me",
    "FÜR DEIN TEAM · AB 5 PERSONEN": "FOR YOUR TEAM · FROM 5 PEOPLE",
    "Für dein Team · ab 5 Personen": "For your team · from 5 people",
    "Mein Team soll besser werden": "I want my team to get better",
    "Schulung für dein ganzes Team in Gastronomie und Hotellerie, online und im eigenen Tempo.": "Training for your whole team in hospitality, online and at its own pace.",
    "Lieber persönlich?": "Prefer to talk in person?",
    "Schreib uns direkt": "Write to us directly",
    "Mitarbeiterschulung ansehen": "See staff training",
    "Dein nächster Schritt: Kurse, die im Betrieb wirken": "Your next step: courses that work in your business",
    "Unsere Online-Kurse sind so aufgebaut, dass du das Gelernte sofort umsetzen kannst. Ob im Restaurant, im Hotel oder im Café, in der Küche, im Service oder in der Betriebsleitung: kompakt, verständlich und gemacht für den Alltag in der Hospitality.": "Our online courses are built so you can put what you learn into practice straight away. In a restaurant, hotel or café, in the kitchen, in service or in management: compact, clear and made for everyday hospitality. The courses are in German with English subtitles.",
    "Alle Online-Kurse für Restaurants, Hotels und Cafés findest du in der Übersicht zur": "You can find all online courses for restaurants, hotels and cafés in the overview of",
    "Weiterbildung in der Gastronomie": "hospitality training",
    ". Grundlagen zu Führung, Finanzen, Küche und Service bündelt unser": ". Our knowledge hub brings together the basics of leadership, finance, kitchen and service:",
    "Wissen für die Gastronomie": "Hospitality knowledge",
    "Intensiv-Kurs Online": "Intensive online course",
    "Du lernst alles, was du über Teamaufbau, Führung und Veränderung wissen solltest": "You learn everything you should know about building teams, leadership and change",
    "Du bekommst hilfreichen Methoden und Vorlagen an die Hand, um Team und Organisation erfolgreich zu gestalten": "You get helpful methods and templates to shape your team and organisation successfully",
    "Du lernst alles über Onboarding, Hiring und Personalgespräche": "You learn all about onboarding, hiring and staff conversations",
    "Teamführung lernen": "Learn team leadership",
    "Selbstmanagement und Team Organisation": "Self-Management and Team Organisation",
    "Du lernst Prioritäten klar zu setzen und fokussierter zu arbeiten": "You learn to set clear priorities and work with more focus",
    "Methoden für bessere Organisation und schnellere Entscheidungen": "Methods for better organisation and faster decisions",
    "Du entwickelst Strukturen, die dein Team entlasten und den Alltag erleichtern": "You build structures that take pressure off your team and make everyday work easier",
    "Selbstmanagement lernen": "Learn self-management",
    "Marketing und Mitarbeiterführung": "Marketing and Staff Leadership",
    "Du lernst, wie erfolgreiches Restaurant Marketing neue Gäste gewinnt und langfristig bindet": "You learn how successful restaurant marketing wins new guests and keeps them for the long term",
    "Du entwickelst Strategien für Teamaufbau, Mitarbeiterführung und starke Zusammenarbeit": "You develop strategies for building teams, leading staff and working well together",
    "Du erhältst praktische Methoden für Branding, Positionierung und Sichtbarkeit in der Gastronomie": "You get practical methods for branding, positioning and visibility in hospitality",
    "Marketing und Führung lernen": "Learn marketing and leadership",
    "Business Basics Kurs": "Business Basics Course",
    "Du lernst alle Business Basics der Gastronomie kennen und anzuwenden": "You get to know and apply all the business basics of hospitality",
    "Schritt für Schritt für alle, die die Grundlagen erfolgreicher Gastronomie auffrischen möchten": "Step by step for everyone who wants to refresh the basics of a successful hospitality business",
    "Du erhältst die wichtigsten Business Unterlagen wie bspw. Rechen-Vorlagen zum Download": "You get the most important business documents, such as calculation templates, to download",
    "Kennzahlen verstehen lernen": "Learn to understand key figures",
    "599 €": "€599",
    "KOSTENLOSE VORLAGEN": "FREE TEMPLATES",
    "Kostenlose Vorlagen": "Free templates",
    "Kostenlose Vorlagen für dein Restaurant": "Free templates for your business",
    "Kalkulation, Führung, Gründung, Service, Küche, Marketing und mehr: 14 Praxisvorlagen als PDF, sofort einsetzbar.": "Costing, leadership, founding, service, kitchen, marketing and more: 14 practical templates as PDF, ready to use (in German).",
    "Alle Vorlagen ansehen": "Get your free templates",
    "Kostenlos, als PDF per E-Mail.": "Free, as PDF by email.",
    "Was möchtest du heute lernen?": "What do you want to learn today?",
    "Weiter lernen": "Keep learning",
    "WEITER LERNEN": "KEEP LEARNING"
  };
  var L = {
    "/masterclass": "/en/masterclass", "/mitarbeiterschulung-gastronomie": "/en-staff-training",
    "/gastronomie-weiterbildung": "/en/courses", "/wissen": "/en/knowledge", "/kostenlose-vorlagen": "/en-free-templates",
    "/winning-teams-leadership": "/en/winning-teams-leadership", "/selbstmanagement-kurs": "/en/selbstmanagement-kurs",
    "/marketing-mitarbeiterfuehrung-kurs": "/en/marketing-mitarbeiterfuehrung-kurs", "/business-basics-kurs": "/en/business-basics-kurs",
    "/profitgamechangerkurs": "/en/profitgamechangerkurs", "/menu-gamechanger-programm": "/en/menu-gamechanger-programm",
    "/kitchen-kickstarter-kurs": "/en/kitchen-kickstarter-kurs", "/service-excellence-gastronomie-kurs": "/en/service-excellence-gastronomie-kurs",
    "/onlinekurs-franchising-in-der-gastronomie": "/en/onlinekurs-franchising-in-der-gastronomie",
    "/weiterbildung-arbeitgeber": "/en/employer-funded-training", "/weiterbildung-fuer-betriebe": "/en/training-for-businesses"
  };
  function tr() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) {
      var p = n.parentElement;
      if (!p || p.closest("script,style,header")) continue;
      var s = n.nodeValue, k = s.replace(/\s+/g, " ").trim();
      if (k && Object.prototype.hasOwnProperty.call(T, k)) n.nodeValue = s.replace(s.trim(), T[k]);
    }
    var imgs = document.querySelectorAll(".rh-up img");
    for (var i = 0; i < imgs.length; i++) imgs[i].alt = "Preview: free templates for your business (in German)";
    var as = document.querySelectorAll("a[href]");
    for (var j = 0; j < as.length; j++) {
      var a = as[j];
      if (a.closest("header")) continue;
      var u;
      try { u = new URL(a.getAttribute("href"), location.href); } catch (e) { continue; }
      if (!/restauranthero\.de$/.test(u.hostname)) continue;
      if (L[u.pathname]) { a.setAttribute("href", L[u.pathname] + u.hash); }
      else if (/^\/blog\/(?!en-)[^\/]+$/.test(u.pathname) && !a.getAttribute("data-rh-en")) { a.setAttribute("data-rh-en", "1"); (function (el, p, h) { var _m = (window.__RHSL || {})[p.slice(6)]; if (_m) { el.setAttribute("href", "/blog/en-" + _m + h); return; } fetch("/blog/en-" + p.slice(6), { method: "HEAD" }).then(function (r) { if (r.ok) el.setAttribute("href", "/blog/en-" + p.slice(6) + h); }); })(a, u.pathname, u.hash); }
      else if (u.pathname === "/blog" && !u.search) { a.setAttribute("href", "/en/blog"); }
    }
    var sw = document.querySelectorAll(".rh-langsw a");
    for (var m = 0; m < sw.length; m++) {
      var lab = sw[m].textContent.trim();
      if (lab === "DE") sw[m].setAttribute("href", deUrl);
      if (lab === "EN") sw[m].setAttribute("href", path);
    }
  }
  var deUrl = "/blog";
  var _rs = window.__RHSL || {}, _pp = path.replace(/\/$/, "");
  for (var _d in _rs) { if ("/blog/en-" + _rs[_d] === _pp) { deUrl = "/blog/" + _d; } }
  if (deUrl === "/blog") try {
    fetch("/blog/" + path.slice(9), { method: "HEAD" }).then(function (r) { if (r.ok) { deUrl = "/blog/" + path.slice(9); tr(); } });
  } catch (e) {}
  document.addEventListener("DOMContentLoaded", tr);
  window.addEventListener("load", function () { tr(); setTimeout(tr, 800); });
})();
