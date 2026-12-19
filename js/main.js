/* The Urban Sponge — interactions */
(function () {
  "use strict";

  /* Sticky header state */
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (header) { header.classList.toggle("scrolled", window.scrollY > 40); }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile navigation */
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  function closeMenü() {
    if (!links || !toggle) { return; }
    links.classList.remove("open");
    toggle.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A" || e.target === links) { closeMenü(); }
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeMenü();
      if (chatPanel) { chatPanel.classList.remove("is-open"); }
    }
  });

  /* Back button inside the mobile menu closes it */
  var menuBack = document.getElementById("menuBack");
  if (menuBack) {
    menuBack.addEventListener("click", closeMenü);
  }

  /* Scroll-reveal animations */
  var revealEls = document.querySelectorAlle(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  /* Animiert counters in hero */
  function animateCount(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    var suffix = el.getAttribute("data-suffix") || "";
    var duration = 1400;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counters = document.querySelectorAlle(".stat-num");
  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            cio.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(animateCount);
  }

  /* Interaktiv sponge-city principles */
  var principleData = {
    retention: {
      title: "Speicherung",
      text: "Regenwasser wird vor Ort zwischengespeichert, statt sofort abgeleitet zu werden — das entlastet die Kanalisation bei Starkregen."
    },
    infiltration: {
      title: "Versickerung",
      text: "Regenwasser versickert über durchlässige Flächen und begrünte Bereiche im Boden, speist das Grundwasser und stellt den natürlichen Wasserkreislauf wieder her."
    },
    storage: {
      title: "Zwischenspeicherung",
      text: "Gesammeltes Regenwasser wird in Tanks und Zisternen gespeichert — eine lokale Wasserreserve für Bewässerung und andere geeignete nicht-trinkwassergeeignete Zwecke."
    },
    evaporation: {
      title: "Verdunstung",
      text: "Wasser gelangt durch Verdunstung und Pflanzentranspiration zurück in die Luft, kühlt das Stadtklima und mildert Hitzeinseln."
    },
    reuse: {
      title: "Wiederverwendung",
      text: "Gespeichertes Regenwasser wird dort eingesetzt, wo keine Trinkwasserqualität nötig ist — für Bewässerung, Pflanzengießen und andere geeignete Zwecke, und senkt so den Bedarf an Trinkwasser."
    }
  };
  var buttons = document.querySelectorAlle(".principle");
  var titleEl = document.getElementById("principleTitle");
  var textEl = document.getElementById("principleText");
  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      buttons.forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");
      var data = principleData[btn.getAttribute("data-principle")];
      if (data && titleEl && textEl) {
        titleEl.textContent = data.title;
        textEl.textContent = data.text;
      }
    });
  });

  /* Interaktiv city illustration (+ hotspots) */
  var cityData = {
    greenroof: {
      title: "Green Roof",
      text: "Extensive und intensive Gründächer halten Regenwasser auf dem Dach zurück, kühlen das Gebäude durch Verdunstung und schaffen neuen Grünraum in der Stadt. Wir planen und installieren sie auf Gewerbe-, Wohn- und öffentlichen Gebäuden."
    },
    cistern: {
      title: "Zisterne & Regenwassernutzung",
      text: "Das Fallrohr leitet Regenwasser in eine unterirdische Zisterne. Das gespeicherte Wasser wird für Bewässerung und andere nicht-trinkwassergeeignete Zwecke wiederverwendet — ein Überlauf lässt überschüssiges Wasser vor Ort versickern, statt in die Kanalisation zu gelangen."
    },
    swale: {
      title: "Regengarten / Mulde",
      text: "Bepflanzte Mulden sammeln Abfluss von Straßen und Dächern, speichern ihn kurz und lassen ihn langsam versickern. Der Oberboden filtert Schadstoffe und senkt das lokale Überflutungsrisiko."
    },
    street: {
      title: "Durchlässige Flächen & Entsiegelung",
      text: "Durchlässige Pflaster, Kiesflächen und entsiegelte Bereiche ersetzen Asphalt und Beton — Regenwasser versickert im Boden, statt in die Kanalisation abzufließen."
    },
    tree: {
      title: "Straßenbäume mit vergrößerten Baumgruben",
      text: "Bäume mit größeren, entsiegelten Wurzelräumen speichern Regenwasser, spenden Schatten und kühlen durch Verdunstung — das senkt Hitzeinseln und verbessert die Luftqualität."
    },
    sewer: {
      title: "Die konventionelle Kanalisation",
      text: "Ohne Schwammstadt-Maßnahmen wird Regenwasser so schnell wie möglich abgeleitet. Bei Starkregen läuft die Kanalisation über — genau das verhindert das Schwammstadt-Prinzip."
    },
    facade: {
      title: "Facade Greening",
      text: "Kletterpflanzen an Gebäudefassaden fangen Regenwasser auf, kühlen die Fassade durch Verdunstung und verbessern die Luftqualität — eine günstige Maßnahme mit großer Mikroklima-Wirkung."
    },
    barrel: {
      title: "Rain Barrel",
      text: "Eine einfache Regentonne am Fallrohr sammelt Regenwasser zum Gießen von Pflanzen und Grünflächen — eine kleine Maßnahme, die den Trinkwasserbedarf sichtbar senkt."
    }
  };
  var hotspots = document.querySelectorAlle(".hotspot");
  var cityTitle = document.getElementById("cityTitle");
  var cityText = document.getElementById("cityText");
  hotspots.forEach(function (hs) {
    hs.addEventListener("click", function () {
      hotspots.forEach(function (h) { h.classList.remove("is-active"); });
      hs.classList.add("is-active");
      var data = cityData[hs.getAttribute("data-spot")];
      if (data && cityTitle && cityText) {
        cityTitle.textContent = data.title;
        cityText.textContent = data.text;
      }
    });
  });

  /* Decorative rain (hero + city photo overlay) — simple CSS drops */
  var rainContainers = document.querySelectorAlle("#rain, .rain-layer");
  if (rainContainers.length && window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    rainContainers.forEach(function (rain) {
      for (var i = 0; i < 45; i++) {
        var drop = document.createElement("span");
        drop.className = "drop";
        drop.style.left = Math.random() * 100 + "%";
        drop.style.animationDuration = 0.8 + Math.random() * 1.4 + "s";
        drop.style.animationDelay = Math.random() * 2 + "s";
        drop.style.opacity = 0.25 + Math.random() * 0.5;
        rain.appendChild(drop);
      }
    });
  }

  /* Before/after slider */
  var baSlider = document.getElementById("baSlider");
  var baRange = document.getElementById("baRange");
  if (baSlider && baRange) {
    baRange.addEventListener("input", function () {
      baSlider.style.setProperty("--pos", baRange.value + "%");
    });
  }

  /* Project gallery filter */
  var filterBtns = document.querySelectorAlle(".filter-btn");
  var galleryCards = document.querySelectorAlle(".gallery-card");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");
      var f = btn.getAttribute("data-filter");
      galleryCards.forEach(function (card) {
        var show = f === "all" || card.getAttribute("data-category") === f;
        card.classList.toggle("hidden", !show);
      });
    });
  });

  /* Play demo video when scrolled into view, pause when out of view */
  var video = document.querySelector(".video-frame video");
  if (video) {
    var playVideo = function () {
      video.defaultMuted = true;
      video.muted = true;
      var p = video.play();
      if (p && p.catch) { p.catch(function () {}); }
    };
    if ("IntersectionObserver" in window) {
      var vio = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) { playVideo(); } else { video.pause(); }
          });
        },
        { threshold: 0.35 }
      );
      vio.observe(video);
    } else {
      playVideo();
    }
  }

  /* Kontaktformular (demo handling) — only exists on contact.html */
  var form = document.getElementById("contactForm");
  var success = document.getElementById("formSuccess");
  if (form && success) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      success.hidden = false;
      form.reset();
    });
  }

  /* Rule-based chat assistant (fully client-side, no external API) */
  var chatFab = document.getElementById("chatFab");
  var chatPanel = document.getElementById("chatPanel");
  var chatClose = document.getElementById("chatClose");
  var chatForm = document.getElementById("chatForm");
  var chatText = document.getElementById("chatText");
  var chatNachrichts = document.getElementById("chatNachrichts");
  var chatChips = document.getElementById("chatChips");

  var botRules = [
    { topic: "Climate Check", keys: ["climate check", "check", "erstgespräch", "erstberatung", "assessment", "termin", "appointment", "book", "buchen", "meeting", "besuch", "visit"],
      answer: "Der Klima-Check ist unsere kostenlose Ersteinschätzung Ihres Grundstücks: Versiegelungsanalyse, Regenwasserpotenzial, Vorschläge für Grüne Infrastruktur und ein vorläufiges Angebot. Buchen Sie direkt im Buchungswidget auf der Seite „Kontakt“ (contact.html#booking) ein kostenloses 30-minütiges Beratungsgespräch — oder machen Sie das interaktive Quiz mit 10 Fragen über „Kostenloser Klima-Check“ im Menü. Die detaillierte Planung wird anschließend separat abgerechnet.",
      followup: "Der Klima-Check umfasst: 1) Versiegelungsanalyse, 2) Regenwasserpotenzial, 3) Vorschläge für Grüne Infrastruktur, 4) vorläufiges Angebot. Nach dem kostenlosen Check ist die detaillierte technische Planung kostenpflichtig." },
    { topic: "costs", keys: ["cost", "price", "expensive", "expensiv", "€", "euro", "kosten", "preis", "teuer", "budget", "per m²", "per square", "quadratmeter", "m2", "costs per", "what does", "was kostet"],
      answer: "Die Kosten hängen vom Grundstück und den Maßnahmen ab. Illustrative Referenz: Unser fiktiver 10.000-m²-Firmen-Schwamm-Campus liegt bei ca. 700.000 € direkten Kosten (780.000 € Vertragspreis, + 18.000 €/Jahr Wartung). Grobe Orientierung pro m²: Entsiegelung/durchlässige Flächen ≈ 150 €/m², Gründach ≈ 50 €/m², Regengarten ≈ 160 €/m², Zisterne ≈ 1.000 €/m³ eingebaut. Alle Zahlen sind illustrative Planungsannahmen, keine Angebote — der kostenlose Klima-Check liefert Ihnen eine realistische Schätzung für Ihr Grundstück.",
      followup: "Kostentreiber: Fläche, Bodenverhältnisse, Dachzugang, Speichervolumen, lokale Lohnkosten. Einsparungen entstehen durch weniger Trinkwasser, geringere Abwassergebühren (wo zutreffend) und vermiedene Überflutungsschäden." },
    { topic: "services", keys: ["service", "solution", "offer", "green roof", "gründach", "rain garden", "beet", "bioswale", "bioswale", "harvest", "ernten", "permeable", "permeable", "depaving", "entsiegeln", "tree", "baum", "leistung", "angebot", "dach", "garten", "was macht ihr", "what do you do", "was bietet"],
      answer: "Wir sind Full-Service-Anbieter mit fünf Kategorien: 1) Gründächer, 2) Regengärten & Mulden, 3) Regenwassernutzung & Zisternen, 4) durchlässige Flächen & Entsiegelung, 5) urbane Grüne Infrastruktur (Bäume, Grünachsen, Fassaden). Wir übernehmen alles von der Standortanalyse über Bau, Wartung bis Monitoring — ein Anbieter, eine Verantwortung.",
      followup: "Die Kategorien lassen sich kombinieren: Gründach + Zisterne + Bewässerungskreislauf ist z. B. ein klassisches Paket für Bürogebäude." },
    { topic: "municipalities", keys: ["municipality", "municipalities", "city", "cities", "kommune", "stadt", "staat", "public", "öffentlich", "behörde"],
      answer: "Kommunen sind eine Kernzielgruppe: Hochwasserschutz, Regenwasserbewirtschaftung, nachhaltige Stadtplanung für Parks, Schulen, Straßen und öffentliche Plätze. Wir koordinieren Genehmigungen, Förderanträge und lokale Akteure — siehe Seite „Kunden“.",
      followup: "Typische kommunale Projekte: Schulhöfe, öffentliche Plätze, Straßenumbauten mit Mulden und Baumgruben sowie Regenwasserkonzepte auf Quartiersebene." },
    { topic: "businesses", keys: ["compan", "business", "firm", "developer", "real estate", "firma", "unternehmen", "immobilie", "campus", "b2b", "esg", "csrd", "csr", "nachhaltigkeitsbericht"],
      answer: "Unser Fokus liegt auf Unternehmen und Projektentwicklern: klimaresiliente Campusse, geringerer Wasserverbrauch, langfristiger Immobilienwert und dokumentierte KPIs für ESG/CSRD-Berichte. Siehe „Kunden“ → Für Unternehmen & Projektentwickler.",
      followup: "Für ESG-Berichte liefern wir gemessene KPIs: zurückgehaltenes Regenwasser (m³/Jahr), wiederverwendetes (m³/Jahr), entsiegelte Fläche (m²), begrünte Fläche (m²), Abflussreduktion (%) — enthalten im Projektbericht." },
    { topic: "maintenance", keys: ["maintenance", "care", "wartung", "pflege", "upkeep", "how long do they last", "lebensdauer", "durability", "garantie", "warranty"],
      answer: "Grüne Infrastruktur braucht langfristige Pflege — deshalb bieten wir Wartungsverträge an (z. B. 18.000 €/Jahr für den Referenz-Campus): Gründach-Pflege 2×/Jahr, Pflanzen- und Baumpflege, Zisternen- und Leitungsinspektion sowie dokumentiertes Monitoring. Typische Lebensdauer: Gründächer 30+ Jahre mit Pflege, Zisternen 50+ Jahre.",
      followup: "Zur Wartung gehören: Vegetationskontrolle, Entwässerungsprüfung, Sedimententfernung aus Mulden, Pumpen-/Filterkontrolle sowie ein jährlicher Wirkungsbericht mit KPIs." },
    { topic: "contact", keys: ["contact", "email", "phone", "reach", "kontakt", "mail", "telefon", "adresse", "call", "anrufen", "whatsapp", "where are you", "wo seid ihr", "location", "standort", "response", "antwortzeit", "how fast", "wie schnell", "human", "mensch", "echter mensch"],
      answer: "Sie erreichen uns über das Kontaktformular auf der Seite „Kontakt“, unter hello@theurbansponge.example oder +49 30 000 000 00 (Mo–Fr 9–17 Uhr), Torstraße 1, 10119 Berlin. Antwort innerhalb eines Werktags. Lieber telefonieren? Buchen Sie im Buchungswidget (Seite „Kontakt“, unten) ein kostenloses 30-minütiges Video-Beratungsgespräch.",
      followup: "Bei akuten Wasserschäden: Fotos + Wasserstände dokumentieren, dann anrufen — aktive Wassereintritte priorisieren wir." },
    { topic: "video", keys: ["video", "watch", "film", "regenrinne", "downspout", "abspielen", "film", "ansehen"],
      answer: "Auf der Seite „Die Schwammstadt“ gibt es ein Video, das zeigt, wie ein herkömmliches Fallrohr Regenwasser direkt in die Kanalisation leitet — es läuft automatisch, wenn Sie hinscrollen. Darüber finden Sie außerdem die animierte Grafik zum Wasserkreislauf mit 4 nummerierten Stationen." },
    { topic: "greetings", keys: ["hello", "hi", "hey", "hallo", "guten", "moin", "servus", "yo", "good morning", "good afternoon", "hii", "hola"],
      answer: "Hallo! Ich bin der Sponge-Assistent. Fragen Sie mich alles zu The Urban Sponge — Leistungen, den kostenlosen Klima-Check, Terminbuchung, Kosten, Ablauf, Wartung — auf Deutsch oder Englisch. Schnelle Ideen finden Sie in den Chips unten!" },
    { topic: "thanks", keys: ["thank", "danke", "thanks", "super", "toll", "great", "hilfreich", "helpful", "nice", "cool", "perfekt", "prima", "vielen dank"],
      answer: "Gern geschehen! Wenn Sie den nächsten Schritt gehen wollen: buchen Sie ein kostenloses Beratungsgespräch auf der Seite „Kontakt“ oder starten Sie den kostenlosen Klima-Check." },
    { topic: "about", keys: ["who", "about", "company", "team", "wer", "firma", "über uns", "who are you", "wer bist du", "bist du eine ki", "bist du echt", "real company", "echtes unternehmen", "ai", "künstliche intelligenz", "bot", "chatbot", "school", "schulprojekt", "fiktiv", "fictional"],
      answer: "Ich bin der Sponge-Assistent — ein regelbasierter Chat, der zu 100 % in Ihrem Browser läuft (keine Daten verlassen Ihr Gerät). The Urban Sponge selbst ist ein fiktives Unternehmenskonzept für ein Schulprojekt: ein Full-Service-Klimaanpassungsunternehmen, „Wir machen Städte zu Schwämmen“. Auf der Seite „Über uns“ zeigen wir Mission, Werte, Prozess und Team.",
      followup: "Ich kann nicht surfen oder lernen — aber ich kenne das ganze Konzept: Schwammstadt-Prinzip, Leistungen, Ablauf, Kosten, Risiken, Marketing. Fragen Sie!" },
    { topic: "sponge city principle", keys: ["sponge city", "schwammstadt", "principle", "prinzip", "how does it work", "funktioniert", "was ist", "what is", "erklär", "explain"],
      answer: "Eine Schwammstadt funktioniert wie ein Schwamm: Sie hält Regenwasser lokal zurück, versickert, speichert, verdunstet und verwertet es — statt es abzuleiten. Fünf Prinzipien: 1) Speicherung, 2) Versickerung, 3) Zwischenspeicherung, 4) Verdunstung, 5) Wiederverwendung. Probieren Sie die interaktiven Tabs und die +-Hotspots auf dem Stadtfoto auf der Seite „Die Schwammstadt“ aus!",
      followup: "Konventionelle Städte leiten Regenwasser innerhalb von Minuten in die Kanalisation; eine Schwammstadt hält ihn vor Ort — das reduziert Überschwemmungen, speist das Grundwasser und kühlt die Straßen durch Verdunstung." },
    { topic: "retention", keys: ["retention", "retain", "zurückhalten", "speichern", "how much water", "wie viel wasser", "liter", "m³"],
      answer: "Speicherung = Regenwasser vor Ort zwischenpuffern. Ein Gründach hält ca. 50–80 % des Jahresniederschlags zurück (je nach Substratstärke); Mulden und Zisternen schaffen zusätzlichen Speicher. Nutzen Sie den Regenwasser-Rechner auf der Klima-Check-Seite, um die Liter für Ihre Dachfläche zu schätzen!",
      followup: "1 mm Regen auf 1 m² = 1 Liter. Ein 500-m²-Dach bei 600 mm Jahresniederschlag = 300.000 L/Jahr — ein Gründach kann etwa die Hälfte davon zurückhalten." },
    { topic: "infiltration", keys: ["infiltration", "versickerung", "seep", "boden", "soil", "versickern", "grundwasser"],
      answer: "Versickerung lässt Regenwasser über durchlässige Flächen und bepflanzte Mulden im Boden versickern und speist das Grundwasser. Am besten in sandigem/kiesigem Boden; lehmiger Boden braucht stattdessen Speicher (Zisterne) + kontrollierten Überlauf. Den Boden testen wir bei der Standortanalyse.",
      followup: "Durchlässige Pflaster versickern je nach Unterbau und Verschmutzung typischerweise 100–500 L/m² pro Stunde — die Pflege (Absaugen) hält sie leistungsfähig." },
    { topic: "storage", keys: ["storage", "speicher", "cistern", "zisterne", "tank", "fass", "tonne", "rain barrel", "reg barrel"],
      answer: "Zwischenspeicherung sammelt Regenwasser in Zisternen/Tanks für die spätere Nutzung — hauptsächlich Bewässerung. Unser Beispiel-Campus plant eine 100-m³-Erdzisterne; eine einfache Regentonne am Fallrohr ist die kleine Einstiegsversion. Der Überlauf kann vor Ort versickern.",
      followup: "Faustregel zur Dimensionierung: Speicher ≈ 5 % des jährlichen Dachabflusses für Bewässerung; größere Volumen für Toilettenspülung (wo zulässig)." },
    { topic: "evaporation & cooling", keys: ["evaporation", "verdunstung", "cool", "kühlung", "heat", "hitze", "heat island", "wärmeinsel", "temperature", "temperatur", "co2", "co₂"],
      answer: "Verdunstung und Pflanzentranspiration geben Wasser an die Luft ab und kühlen das Mikroklima — Gründächer, Bäume und Regengärten können Oberflächentemperaturen um mehrere Grad gegenüber Asphalt senken und Hitzeinseln reduzieren. Bäume spenden zusätzlich Schatten und filtern die Luft.",
      followup: "Effekt: Gründächer können im Sommer oberflächlich 20–30 °C kühler sein als Bitumendächer — und senken den Kühlenergiebedarf im Gebäude." },
    { topic: "reuse", keys: ["reuse", "wiederverwenden", "use", "nutzen", "bewässerung", "irrigation", "bewässern", "trinkwasser", "drinking water", "gießen", "toilet", "toilette", "spülen"],
      answer: "Wiederverwendung: Gesammeltes Regenwasser wird dort genutzt, wo keine Trinkwasserqualität nötig ist — Bewässerung, Pflanzengießen, Reinigung, Toilettenspülung (wo lokal zulässig). Es gelangt nie in das Trinkwassersystem: getrennte Leitungen, Rückstauschutz, regelmäßige Inspektionen.",
      followup: "Einsparpotenzial: Allein die Bewässerung kann den Trinkwasserbedarf eines Grundstücks im Sommer um 30–50 % senken." },
    { topic: "process", keys: ["process", "ablauf", "phase", "phasen", "projektablauf", "how do you work", "wie arbeitet ihr", "schritt", "steps", "next steps"],
      answer: "Fünf Phasen: 1) Standortanalyse, 2) Individuelle Planung, 3) Projektkoordination (Budget, Zeitplan, Genehmigungen, Partner), 4) Umsetzung durch unser Team + Fachpartner, 5) Wartung & Monitoring mit dokumentierten KPIs. Den Zeitplan sehen Sie auf der Seite „Über uns“.",
      followup: "Zeitplan: typischerweise wenige Monate von der Analyse bis zur Fertigstellung, je nach Umfang und Genehmigungen. Meilenstein-basierte Abrechnung hält Sie auf dem Laufenden." },
    { topic: "timeline", keys: ["timeline", "dauer", "how long", "wie lange", "zeit", "zeitsparen", "schnell", "fast", "quick"],
      answer: "Eine kleine Maßnahme (Regentonne, eine Mulde) ist in Tagen erledigt; eine komplette Campus-Umwandlung dauert inklusive Genehmigungen meist einige Monate. Ihr kostenloser Klima-Check enthält einen realistischen Zeitplan für Ihr Grundstück." },
    { topic: "funding", keys: ["funding", "subsid", "förderung", "fördermittel", "grant", "bank", "finanzierung", "loan", "kredit", "zuschuss", "kfw"],
      answer: "Finanzierungsoptionen: 1) Eigenkapital, 2) Bankkredit (z. B. KfW-Programme für Klimaanpassung, wenn förderfähig), 3) öffentliche Fördermittel für Kommunen und Unternehmen. Wir helfen, förderfähige Programme zu finden — unser Modell hängt aber nicht von Zuschüssen ab.",
      followup: "Tipp: Kommunen gewähren oft geringere Abwassergebühren für entsiegelte/versickernde Flächen — das allein kann einen Teil des Projekts refinanzieren." },
    { topic: "legal & safety", keys: ["legal", "recht", "permit", "genehmigung", "regulation", "rules", "vorgaben", "safe", "sicher", "gesundheit", "health", "hygiene", "trinkwasser", "keim", "bacteria", "mücken", "mosquito", "pests", "geruch", "smell"],
      answer: "Regenwassernutzung ist legal und sicher, wenn richtig geplant: nur nicht-trinkwassergeeignete Zwecke, Trinkwasser nie beigemischt, Rückstauschutz, abgedeckte Zisternen (keine Mücken — und Mulden sind so geplant, dass sie innerhalb von 24–48 h ablaufen, damit kein stehendes Wasser entsteht), regelmäßige Inspektion. Alle Compliance-Prüfungen übernehmen wir in der Planung.",
      followup: "Stehendes Wasser ist das Mückenrisiko — deshalb müssen Mulden schnell ablaufen und Zisternen dicht sein. Das prüfen wir in der Wartung." },
    { topic: "winter", keys: ["winter", "frost", "winterfest", "januar", "schnee", "snow", "eis"],
      answer: "Die Systeme sind frostsicher geplant: Zisternen und Leitungen liegen unter der Frostgrenze, Gründächer nutzen robuste Sedum-Pflanzen, Mulden laufen leer. Wartungsverträge beinhalten saisonale Kontrollen — und Schwammstadt-Maßnahmen helfen sogar im Winter, weil versiegelte Flächen weniger eisigen Abfluss produzieren." },
    { topic: "monitoring & KPIs", keys: ["monitoring", "monitor", "measure", "messen", "impact", "kpi", "report", "bericht", "dokumentation", "nachweis", "proof", "evidence", "beweis"],
      answer: "Wir messen und dokumentieren: Regenwasserrückhalt & -nutzung (m³), begrünte/entsiegelte Flächen (m²), Vegetationsentwicklung, Abflussreduktion. Als jährlicher Projektbericht — direkt nutzbar für ESG/CSRD und Nachhaltigkeitskommunikation. Die KPI-Tabelle finden Sie auf der Seite „Projekte“.",
      followup: "Referenz-Campus: 2.000 m² entsiegelt, 1.500 m² Gründach, 100 m³ Speicher — alles messbar und berichtet." },
    { topic: "competitors & USP", keys: ["competitor", "wettbewerb", "alternative", "vs", "difference", "unterscheid", "unique", "usp", "warum ihr", "why you", "best", "beste"],
      answer: "Wettbewerber sind GaLaBauer, Tiefbauer, Gründach-Spezialisten oder Berater — jeder macht ein Stück. Unser Unterschied: komplettes Projektmanagement aus einer Hand, maßgeschneiderte Konzepte pro Grundstück und messbare, dokumentierte Wirkung. Kein Greenwashing — jede Aussage ist KPI-basiert.",
      followup: "Unsere 3 zentralen Argumente: 1) Klimaresilienz, 2) wirtschaftlicher Nutzen, 3) nachhaltige Reputation — mit Belegen." },
    { topic: "greenwashing", keys: ["greenwashing", "green washing", "lügen", "vertrauen", "trust", "credible", "glaubwürdig", "nachhaltig wirklich"],
      answer: "Wir machen kein Greenwashing: Jede Umweltaussage ist durch gemessene KPIs belegt und in Projektberichten dokumentiert — keine vagen Slogans, keine ungeprüften Zahlen. Das schützt Ihre Reputation ebenso wie unsere." },
    { topic: "social media", keys: ["social", "instagram", "linkedin", "tiktok", "youtube", "follow", "folgen"],
      answer: "Folgen Sie uns auf Instagram, LinkedIn und TikTok (@theurbansponge) — Projektfotos, Vorher-Nachher-Vergleiche und kurze Erklärungen zum Schwammstadt-Prinzip. Die Links finden Sie in der Fußzeile auf jeder Seite!" },
    { topic: "projects & gallery", keys: ["gallery", "projekte", "examples", "beispiele", "referenz", "referenzen", "portfolio", "reference", "case", "case study", "before after", "vorher nachher"],
      answer: "Sehen Sie sich die Seite „Projekte“ an: filterbare Galerie (Kommunen / Unternehmen / Entwickler), ein interaktiver Vorher-Nachher-Schieber mit KPI-Chips und das Beispiel Firmen-Schwamm-Campus mit Maßnahmen, illustrativen Kosten und erwarteten Nutzen.",
      followup: "Der Schieber zeigt die Campus-Verwandlung: versiegelter Parkplatz → Gründächer, Mulden, Zisterne, Bäume." },
    { topic: "interactive map", keys: ["explore", "interactive", "grafik", "illustration", "karte", "map", "plus", "hotspot", "klick", "click", "stadtbild", "city image"],
      answer: "Auf der Seite „Die Schwammstadt“: Klicken Sie auf die +-Hotspots im Stadtfoto (Gründach, Fallrohr/Zisterne, Regengarten, durchlässige Straße, Bäume, Fassade, Regentonne), um zu sehen, was jede Maßnahme leistet — plus die animierte Wasserkreislauf-Grafik und den Regen-Overlay!" },
    { topic: "quiz", keys: ["quiz", "fragebogen", "test", "check yourself", "selbsttest", "10 fragen", "questions"],
      answer: "Machen Sie das interaktive Quiz mit 10 Fragen („Kostenloser Klima-Check“ im Menü): sofortige Auswertung auf Ihrem Gerät (0–100) und Ihre Top-3 der empfohlenen Maßnahmen — Gründächer, Mulden, Nutzung, Entsiegelung oder Bäume, je nach Ihren Antworten. Es werden keine Daten versendet.",
      followup: "Unter dem Quiz finden Sie außerdem den Regenwasser-Rechner: Dachfläche, versiegelte Fläche und Niederschlag per Schieberegler einstellen und Liter pro Jahr ablesen." },
    { topic: "partners", keys: ["partner", "architekt", "architect", "ingenieur", "subcontractor", "zulieferer", "kooperation", "cooperation"],
      answer: "Wir arbeiten mit Architekten, Ingenieurbüros und qualifizierten Baupartnern zusammen — und koordinieren alles für Sie. Ein Ansprechpartner, eine Verantwortung, meilensteinbasierte Abrechnung." },
    { topic: "start small", keys: ["pilot", "klein", "small", "start small", "anfangen", "beginnen", "cheap", "günstig", "affordable", "wenig budget", "low budget", "first step", "erster schritt"],
      answer: "Ein guter Start ist eine einzelne Maßnahme: ein Regengarten, ein Dachabschnitt oder eine Zisterne — schnell sichtbare Wirkung, dann Schritt für Schritt erweitern. Sogar eine Regentonne am Fallrohr senkt sichtbar den Trinkwasserverbrauch für Ihren Garten." },
    { topic: "insurance & risk", keys: ["insurance", "versicherung", "schaden", "damage", "flood", "überschwemmung", "hochwasser", "risiko", "risk", "haftung", "liability"],
      answer: "Schwammstadt-Maßnahmen senken das Überflutungs- und Hitzeschadenrisiko Ihres Grundstücks — Mulden und Zisternen puffern Starkregenspitzen, die sonst die Kanalisation überlasten würden. Die Risikoreduktion dokumentieren wir für Ihre Versicherung. (Fiktives Konzept: keine echten Policen.)" },
    { topic: "biodiversity", keys: ["biodiversity", "biodiversität", "tiere", "insekten", "bienen", "vögel", "natur", "animals", "pollinators"],
      answer: "Gründächer, Regengärten und Stadtbäume schaffen Lebensraum für Insekten, Bienen und Vögel — heimische Bepflanzung maximiert die Biodiversität. In jedes Konzept integrieren wir Pflanzpläne mit regionalen Arten." },
    { topic: "property value", keys: ["property value", "wert", "immobilienwert", "value", "wertsteigerung", "rent", "miete", "attractive", "attraktiv", "mieter"],
      answer: "Klimaangepasste Immobilien sind attraktiver: kühlere Innenhöfe, niedrigere Nebenkosten, dokumentierte Nachhaltigkeit — Mieter und Käufer achten zunehmend darauf. Grünflächen steigern den wahrgenommenen Immobilienwert." },
    { topic: "weather", keys: ["weather", "regen", "rain today", "wetter heute", "regnet", "forecast", "wettervorhersage"],
      answer: "Ich kann das aktuelle Wetter nicht prüfen — aber genau darum geht es in der Schwammstadt: Was auch immer fällt, wir halten es lokal zurück, speichern und verwenden es, statt dass die Straßen überflutet werden." },
    { topic: "inspiration", keys: ["berlin", "regenwasseragentur", "vergleich", "inspiration", "inspiriert", "rwa"],
      answer: "Unsere Seite ist von der Berliner Regenwasseragentur (regenwasseragentur.berlin/schwammstadt) inspiriert, um das Schwammstadt-Prinzip zu erklären — dieselbe Idee: Regenwasser in der Stadt halten. The Urban Sponge ist ein fiktives Full-Service-Unternehmen mit eigener Marke und wirtschaftlichem Fokus." },
    { topic: "bye", keys: ["bye", "tschüss", "ciao", "bis dann", "pfiat", "see you", "byebye", "good night", "gute nacht"],
      answer: "Tschüss! Machen Sie den nächsten Schritt: buchen Sie ein kostenloses Beratungsgespräch auf der Seite „Kontakt“ oder starten Sie den kostenlosen Klima-Check. Wir machen Städte zu Schwämmen — Grundstück für Grundstück." },
    { topic: "joke", keys: ["joke", "witz", "lustig", "funny", "lach", "smile", "smile"],
      answer: "Warum ging der Schwamm zur Schule? Um ein kleiner „Aufsauger“ zu werden! Aber jetzt im Ernst — haben Sie eine echte Frage zu Schwammstädten?" },
    { topic: "navigation", keys: ["where", "page", "menu", "navigate", "wo finde", "seite", "wo ist", "\u00fcbersicht", "overview", "sitemap"],
      answer: "Navigation: Start, Die Schwammstadt (Prinzip + interaktives Foto), Unsere Lösungen, Projekte (Galerie + Vorher/Nachher), Kunden, Erfahrungen, Über uns (Prozess + Team + FAQ), Kontakt (Formular + Buchung), Kostenloser Klima-Check (Quiz + Rechner), One-Pager (PDF in der Fußzeile). Nutzen Sie einfach das Menü oben!",
      followup: "Tipp: Die Fußzeile auf jeder Seite verlinkt alles, inklusive des druckbaren One-Pager-PDFs." },
    { topic: "capabilities", keys: ["what can you do", "help", "hilfe", "kannst du", "funktionsumfang", "what do you know", "was wei\u00dft du", "was kannst du"],
      answer: "Ich kann erklären: das Schwammstadt-Prinzip & seine 5 Prinzipien, unsere 5 Leistungskategorien, den Projektablauf (5 Phasen), Kosten & Förderung, Wartung & Monitoring, Recht/Sicherheit, Zielgruppen, Wettbewerber/USPs, ESG/KPIs, Terminbuchung, Quiz & Rechner. Auf Deutsch oder Englisch!",
      followup: "Bester Einstieg: fragen Sie „Was ist eine Schwammstadt?“ oder „Was kostet ein Gründach?“" },
    { topic: "mood", keys: ["how are you", "wie geht", "alles gut", "wie gehts", "gut drauf"],
      answer: "Danke, mir geht es prächtig \u2014 voll aufgeladen und bereit, Fragen aufzusaugen! Wie kann ich Ihnen helfen?" }
  ];
  var fallback = "Gute Frage! Ich helfe Ihnen bei: Was eine Schwammstadt ist, unseren fünf Leistungen, dem kostenlosen Klima-Check, Kosten & Förderung, Projektablauf, Wartung & Monitoring, Recht & Sicherheit, Zielgruppen, Wettbewerbern und Kontakt. Probieren Sie auch den FAQ-Bereich auf der Seite „Über uns“ — oder fragen Sie mich auf Deutsch!";

  function addMsg(text, who) {
    var div = document.createElement("div");
    div.className = "chat-msg " + who;
    div.textContent = text;
    chatNachrichts.appendChild(div);
    chatNachrichts.scrollTop = chatNachrichts.scrollHeight;
  }
  var lastRule = null;
  var lastEntities = {};
  function normStr(t) {
    return t.toLowerCase().replace(/[?!. ,:;"'\u2019()\u2013\u2014-]/g, " ").replace(/\s+/g, " ").trim();
  }
  function stem(w) {
    if (w.length > 4 && /[^s]s$/.test(w)) { return w.slice(0, -1); }
    if (w.length > 5 && /(ches|shes|xes)$/.test(w)) { return w.slice(0, -2); }
    if (w.length > 6 && /en$/.test(w) && !/men$/.test(w)) { return w.slice(0, -2); }
    return w;
  }
  /* typo tolerance: edit distance <= 1 for longer words */
  function fuzzy1(a, b) {
    if (a === b) { return true; }
    if (Math.abs(a.length - b.length) > 1) { return false; }
    if (a.length === b.length) {
      var diff = 0;
      for (var i = 0; i < a.length; i++) { if (a[i] !== b[i]) { diff++; if (diff > 1) { return false; } } }
      return true;
    }
    var sh = a.length < b.length ? a : b, lo = a.length < b.length ? b : a;
    for (var j = 0; j < lo.length; j++) {
      if (lo.slice(0, j) + lo.slice(j + 1) === sh) { return true; }
    }
    return false;
  }
  function extractEntities(q) {
    var m = q.match(/(\d[\d.,]*)\s*(m2|m\u00b2|qm|quadratmeter)/);
    if (m) { lastEntities.area = parseFloat(m[1].replace(",", ".")); }
    var m2 = q.match(/(\d[\d.,]*)\s*(mm|niederschlag)/);
    if (m2) { lastEntities.rain = parseFloat(m2[1].replace(",", ".")); }
  }
  function isGerman(q) {
    return /[äöüß]/.test(q) || /(^| )(was|wie|wer|wann|warum|kostet|ist|sind|du|wir|ich|unsere|unser|mit|bei|für|auf|ein|eine|den|die|das|nicht|kein|kannst|könnt|habt|habe|bin|geht|findest|denkst|meinst|erklär|erkläre|gibt|es)/.test(q + " ");
  }
  function botAnswer(question) {
    var q = normStr(question);
    extractEntities(q);
    var words = q.split(" ");
    var wordsStem = words.map(stem);
    var qStem = wordsStem.join(" ");
    var scored = [];
    for (var i = 0; i < botRules.length; i++) {
      var rule = botRules[i], score = 0;
      for (var k = 0; k < rule.keys.length; k++) {
        var key = normStr(rule.keys[k]);
        var keyStem = key.split(" ").map(stem).join(" ");
        var hit = keyStem && qStem.indexOf(keyStem) !== -1;
        if (!hit && key.indexOf(" ") === -1 && key.length > 5) {
          for (var w = 0; w < wordsStem.length; w++) {
            if (fuzzy1(wordsStem[w], keyStem)) { hit = true; break; }
          }
        }
        if (hit) { score += rule.keys[k].length * (key.indexOf(" ") !== -1 ? 1.6 : 1); }
      }
      if (score > 0) { scored.push({ rule: rule, score: score }); }
    }
    scored.sort(function (a, b) { return b.score - a.score; });
    var best = scored.length ? scored[0] : null;
    /* continuation questions reuse the last topic */
    if (!best && lastRule && /(^| )(and|also|what about|why|how|more|else|other|warum|wie|noch|weitere|andere|außerdem|tell me more)/.test(q + " ")) {
      return lastRule.followup || ("More on " + lastRule.topic + ": " + lastRule.answer);
    }
    if (best) {
      lastRule = best.rule;
      var ans = best.rule.answer;
      /* multi-intent: append a one-liner about a second detected topic */
      if (scored[1] && scored[1].score > best.score * 0.7 && scored[1].rule.topic !== best.rule.topic) {
        ans += " Related (" + scored[1].rule.topic + "): " + scored[1].rule.answer.split(".")[0] + ".";
      }
      /* personalize with numbers the user mentioned */
      if (lastEntities.area && (best.rule.topic === "retention" || best.rule.topic === "costs" || best.rule.topic === "sponge city principle")) {
        var rain = lastEntities.rain || 600;
        ans += " For your " + Math.round(lastEntities.area).toLocaleString("en-US") + " m² at ~" + rain + " mm/Jahr — das sind etwa " + Math.round(lastEntities.area * rain).toLocaleString("en-US") + " Liter Regen pro Jahr — probieren Sie den Rechner auf der Klima-Check-Seite aus!";
      }
      return ans;
    }
    lastRule = null;
    /* smarter fallback: suggest the closest matching topics */
    var overlap = [];
    for (var r = 0; r < botRules.length; r++) {
      var cnt = 0;
      for (var k2 = 0; k2 < botRules[r].keys.length; k2++) {
        var kw = normStr(botRules[r].keys[k2]).split(" ")[0];
        if (kw.length > 3 && wordsStem.indexOf(stem(kw)) !== -1) { cnt++; }
      }
      if (cnt > 0) { overlap.push({ topic: botRules[r].topic, cnt: cnt }); }
    }
    overlap.sort(function (a, b) { return b.cnt - a.cnt; });
    var sug = overlap.slice(0, 3).map(function (o) { return o.topic; });
    if (isGerman(q)) {
      return "Gute Frage! Ich kann dir helfen mit: Schwammstadt-Prinzip, unsere 5 Leistungen, kostenloser Climate Check, Kosten & Förderung, Projektablauf, Wartung & Monitoring, Recht & Sicherheit, Zielgruppen, Wettbewerber, Kontakt. " + (sug.length ? "Am ehesten passt: " + sug.join(", ") + "." : "Versuch es z. B. mit „Was kostet ein Gründach?“");
    }
    return fallback + (sug.length ? " Closest topics: " + sug.join(", ") + "." : "");
  }
  function sendChat(text) {
    if (!text.trim()) { return; }
    addMsg(text, "user");
    var thinking = document.createElement("div");
    thinking.className = "chat-msg bot thinking";
    thinking.innerHTML = '<span class="tdot"></span><span class="tdot"></span><span class="tdot"></span>';
    chatNachrichts.appendChild(thinking);
    chatNachrichts.scrollTop = chatNachrichts.scrollHeight;
    var delay = 1000 + Math.random() * 2000; /* 1–3 s "thinking" */
    setTimeout(function () {
      thinking.classList.remove("thinking");
      thinking.textContent = botAnswer(text);
      chatNachrichts.scrollTop = chatNachrichts.scrollHeight;
    }, delay);
  }
  if (chatFab && chatPanel && chatClose && chatForm && chatText && chatNachrichts && chatChips) {
    chatFab.addEventListener("click", function () {
      var opening = !chatPanel.classList.contains("is-open");
      chatPanel.classList.toggle("is-open", opening);
      if (opening && chatNachrichts.children.length === 0) {
        addMsg("Hi! I'm the Sponge-Assistent. Ask me anything about The Urban Sponge — services, free Climate Check, costs, projects…", "bot");
      }
      if (opening) { chatText.focus(); }
    });
    chatClose.addEventListener("click", function () { chatPanel.classList.remove("is-open"); });
    chatForm.addEventListener("submit", function (e) {
      e.preventDefault();
      sendChat(chatText.value);
      chatText.value = "";
    });
    chatChips.addEventListener("click", function (e) {
      if (e.target.tagName === "BUTTON") { sendChat(e.target.getAttribute("data-q")); }
    });
  }

  /* Back-to-top button */
  var toTop = document.getElementById("toTop");
  if (toTop) {
    window.addEventListener("scroll", function () {
      toTop.classList.toggle("show", window.scrollY > 600);
    }, { passive: true });
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* Kostenloser Klima-Check quiz (on-device evaluation, no external API) */
  var quizCard = document.getElementById("quizCard");
  if (quizCard) {
    var MEASURES = {
      greenroof: "Gründächer — retain rainwater on the roof and cool the building",
      swale: "Regengärten & Mulden — sammeln und versickern Abfluss lokal",
      harvest: "Regenwassernutzung & Zisternen — speichern Regenwasser für Bewässerung und Wiederverwendung",
      depave: "Permeable Surfaces & Depaving — let sealed areas infiltrate again",
      trees: "Urbane Grüne Infrastruktur — Bäume und Grün gegen Hitzeinseln"
    };
    var QUESTIONS = [
      { q: "Welche Art von Grundstück ist es?", opts: [
        { label: "Firmen-Campus / Gewerbestandort", tags: { harvest: 2, greenroof: 2, depave: 2, trees: 1 } },
        { label: "Kommunales Gebäude / öffentlicher Raum", tags: { swale: 2, depave: 2, trees: 2 } },
        { label: "Wohngebäude / Quartier", tags: { greenroof: 2, swale: 1, harvest: 2, trees: 2 } },
        { label: "Sonstiges / Mischnutzung", tags: { swale: 1, depave: 1, trees: 1, harvest: 1 } } ] },
      { q: "Ungefähre Gesamtfläche des Grundstücks?", opts: [
        { label: "Under 1,000 m²", tags: { greenroof: 1, harvest: 2 } },
        { label: "1,000 – 5,000 m²", tags: { depave: 1, swale: 2, greenroof: 1 } },
        { label: "5,000 – 20,000 m²", tags: { depave: 2, swale: 2, harvest: 2, greenroof: 2, trees: 1 } },
        { label: "Over 20,000 m²", tags: { depave: 2, swale: 2, harvest: 2, greenroof: 2, trees: 2 } } ] },
      { q: "Wie viel der Fläche ist versiegelt (Asphalt, Beton, Pflaster)?", opts: [
        { label: "Almost everything", tags: { depave: 3, swale: 2 } },
        { label: "Gemischt versiegelt und grün", tags: { depave: 2, trees: 2 } },
        { label: "Überwiegend schon grün", tags: { trees: 1, greenroof: 1 } } ] },
      { q: "Gibt es bereits ein Gründach?", opts: [
        { label: "No", tags: { greenroof: 3 } },
        { label: "Planned", tags: { greenroof: 1 } },
        { label: "Yes, one or more", tags: { greenroof: 0, harvest: 1 } } ] },
      { q: "Wohin fließt das Regenwasser heute?", opts: [
        { label: "Direkt in die Kanalisation", tags: { harvest: 3, swale: 3, greenroof: 2, depave: 2 } },
        { label: "Partially retained", tags: { harvest: 2, swale: 2 } },
        { label: "Bereits gesammelt und wiederverwendet", tags: { harvest: 0, swale: 1 } } ] },
      { q: "Überflutungen oder Wasserschäden bei Starkregen?", opts: [
        { label: "Often", tags: { swale: 3, depave: 3, harvest: 2 } },
        { label: "Sometimes", tags: { swale: 2, depave: 2, harvest: 1 } },
        { label: "Rarely / never", tags: { trees: 1, greenroof: 1 } } ] },
      { q: "Wie stark ist das Sommerhitze-Problem auf dem Grundstück?", opts: [
        { label: "Very strong", tags: { trees: 3, greenroof: 2, swale: 1 } },
        { label: "Noticeable", tags: { trees: 2, greenroof: 1 } },
        { label: "Hardly any", tags: { trees: 1 } } ] },
      { q: "Kennen Sie die Boden- / Entwässerungsverhältnisse?", opts: [
        { label: "Unknown", tags: { harvest: 2, swale: 1 } },
        { label: "Permeable soil", tags: { swale: 3, depave: 2 } },
        { label: "Lehmig / schlecht entwässernd", tags: { harvest: 3, greenroof: 1 } } ] },
      { q: "Ungefähres Projektbudget?", opts: [
        { label: "Under €100,000", tags: { harvest: 1, depave: 1 } },
        { label: "€100,000 – €500,000", tags: { swale: 1, depave: 2, greenroof: 1 } },
        { label: "Over €500,000", tags: { greenroof: 2, depave: 2, harvest: 2, swale: 2, trees: 2 } },
        { label: "Not sure yet", tags: { harvest: 1, swale: 1 } } ] },
      { q: "Ihr Hauptziel?", opts: [
        { label: "Flood protection", tags: { swale: 3, depave: 2, harvest: 1 } },
        { label: "Reduce heat", tags: { trees: 3, greenroof: 2 } },
        { label: "Save water & costs", tags: { harvest: 3, greenroof: 1 } },
        { label: "ESG / Nachhaltigkeitsimage", tags: { trees: 2, greenroof: 2, harvest: 1 } } ] }
    ];
    var quizIdx = 0;
    var quizTags = {};
    var quizHistory = [];
    var quizNum = document.getElementById("quizNum");
    var quizQuestion = document.getElementById("quizQuestion");
    var quizOptions = document.getElementById("quizOptions");
    var quizBar = document.getElementById("quizBar");
    var quizBackBtn = document.getElementById("quizBackBtn");
    var quizResult = document.getElementById("quizResult");

    function renderQuestion() {
      var item = QUESTIONS[quizIdx];
      quizNum.textContent = "Question " + (quizIdx + 1) + " of " + QUESTIONS.length;
      quizQuestion.textContent = item.q;
      quizBar.style.width = (quizIdx / QUESTIONS.length * 100) + "%";
      quizBackBtn.disabled = quizIdx === 0;
      quizOptions.innerHTML = "";
      item.opts.forEach(function (opt) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "quiz-opt";
        b.textContent = opt.label;
        b.addEventListener("click", function () { answer(opt); });
        quizOptions.appendChild(b);
      });
    }
    function answer(opt) {
      for (var t in opt.tags) {
        quizTags[t] = (quizTags[t] || 0) + opt.tags[t];
      }
      quizHistory.push(opt.tags);
      quizIdx++;
      if (quizIdx < QUESTIONS.length) { renderQuestion(); } else { showResult(); }
    }
    function showResult() {
      quizBar.style.width = "100%";
      quizCard.hidden = true;
      quizResult.hidden = false;
      var totalTags = 0;
      for (var t in quizTags) { totalTags += quizTags[t]; }
      document.getElementById("quizScore").textContent = Math.min(100, Math.round(totalTags * 100 / 64));
      var ranked = Object.keys(quizTags).sort(function (a, b) { return quizTags[b] - quizTags[a]; }).slice(0, 3);
      var list = document.getElementById("quizMaßnahmes");
      list.innerHTML = "";
      ranked.forEach(function (t) {
        var li = document.createElement("li");
        li.textContent = MEASURES[t] || t;
        list.appendChild(li);
      });
      document.getElementById("quizSummary").textContent =
        " aufgrund Ihrer Antworten hat Ihr Grundstück starkes Potenzial für Schwammstadt-Maßnahmen. " +
        "Die Auswertung oben sortiert die passendsten Maßnahmen für Ihre Situation — " +
        "a detailed on-site Climate Check would verify soil, drainage and exact figures.";
      quizResult.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    quizBackBtn.addEventListener("click", function () {
      if (quizIdx > 0) {
        var last = quizHistory.pop();
        for (var t in last) {
          quizTags[t] -= last[t];
          if (quizTags[t] <= 0) { delete quizTags[t]; }
        }
        quizIdx--;
        renderQuestion();
      }
    });
    document.getElementById("quizRestart").addEventListener("click", function () {
      quizIdx = 0; quizTags = {}; quizHistory = [];
      quizResult.hidden = true;
      quizCard.hidden = false;
      renderQuestion();
    });
    renderQuestion();
  }

  /* Erfahrungen: rotate 3 random testimonials on every page load */
  var testiGrid = document.getElementById("testiGrid");
  if (testiGrid) {
    var TESTIMONIALS = [
      { q: "The Climate Check alone was worth it — and the campus transformation exceeded every expectation. Our parking areas finally cool down in summer, and the impact report made our ESG filing easy.", i: "MK", n: "Martina K.", r: "Head of Facilities, logistics company (Berlin)" },
      { q: "Ein Anbieter für alles — Planung, Bau, Wartung. Kein Gewerke-Chaos, keine Überraschungen. Die Regenwasserzisterne hat sich schneller amortisiert als geplant.", i: "JB", n: "Jonas B.", r: "Managing Director, property developer" },
      { q: "Unser Bürodach ist jetzt ein grünes Paradies, und die gemessene Abflussreduktion ist schwarz auf weiß dokumentiert. Unsere Mieter lieben es — die Leerstandsquote ist gesunken.", i: "AS", n: "Ayla S.", r: "Asset Manager, office portfolio" },
      { q: "Professionell vom ersten Anruf bis zum Abschlussbericht. Der 5-Phasen-Prozess war in jedem Schritt transparent — genau das, was wir für unsere Vorstandspräsentation brauchten.", i: "TW", n: "Thomas W.", r: "COO, manufacturing company" },
      { q: "2.000 m² unseres Parkplatzes wurden entsiegelt und eine 100-m³-Zisterne installiert. Messbar, dokumentiert, termintreu. Unsere Mitarbeitenden merken das kühlere Mikroklima jeden Sommer.", i: "LK", n: "Lena K.", r: "Facility Manager, tech campus" },
      { q: "Der Wartungsvertrag ist das Beste — unsere Gründächer werden bis heute zweimal jährlich inspiziert und der Bericht kommt automatisch. Echte langfristige Partnerschaft.", i: "RH", n: "Robert H.", r: "Real estate investor" },
      { q: "Wir haben drei Anbieter verglichen. The Urban Sponge war der einzige mit messbaren KPIs und einem Festpreisangebot. Die Entscheidung war leicht.", i: "SB", n: "Sandra B.", r: "Head of Sustainability, retail group" },
      { q: "Unser neues Wohnquartier bekam Regengärten und Grünachsen — das Vertriebsteam nutzt die Schwammstadt-Geschichte bei jeder Besichtigung. Es verkauft sich.", i: "DM", n: "David M.", r: "Projektleiter, Wohnungsbauentwickler" },
      { q: "When it rains, I drive Porsche.", i: "AS", n: "Arda S.", r: "Cyborg" }
    ];
    var pool = TESTIMONIALS.slice();
    for (var i = pool.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
    }
    pool.slice(0, 3).forEach(function (t) {
      var card = document.createElement("article");
      card.className = "testi-card reveal visible";
      card.innerHTML =
        '<div class="testi-stars">★★★★★</div>' +
        "<blockquote>“" + t.q + "”</blockquote>" +
        '<div class="testi-person"><div class="testi-avatar">' + t.i + "</div>" +
        "<div><strong>" + t.n + "</strong><span>" + t.r + "</span></div></div>";
      testiGrid.appendChild(card);
    });
  }

  /* Footer year */
  var yearEl = document.getElementById("year");
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }
})();

/* ============================================================
   FEATURES ROUND: splash, theme toggle, rainwater calculator,
   BA slider KPIs, print button, reduced-motion for water loop
   ============================================================ */
(function () {
  "use strict";

  /* Splash screen: fade out on load (with fallback timeout) */
  var splash = document.getElementById("splash");
  var splashDone = false;
  function hideSplash() {
    if (splashDone || !splash) { return; }
    splashDone = true;
    splash.classList.add("done");
    setTimeout(function () { if (splash && splash.parentNode) { splash.parentNode.removeChild(splash); } }, 700);
  }
  if (document.readyState === "complete") { hideSplash(); }
  else { window.addEventListener("load", hideSplash); }
  setTimeout(hideSplash, 1800);
  /* back/forward cache: make sure no overlay state survives */
  window.addEventListener("pageshow", function (e) {
    if (e.persisted) { hideSplash(); }
  });

  /* Helles / dunkles Design toggle (persisted) */
  var themeBtn = document.getElementById("themeToggle");
  var rootEl = document.documentElement;
  function currentTheme() { return rootEl.dataset.theme === "light" ? "light" : "dark"; }
  function applyTheme(t) {
    if (t === "light") { rootEl.dataset.theme = "light"; }
    else { delete rootEl.dataset.theme; }
    try { localZwischenspeicherung.setPosten("us-theme", t); } catch (e) {}
  }
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      applyTheme(currentTheme() === "light" ? "dark" : "light");
    });
  }

  /* Regenwasser-Rechner (illustrative, on-device) */
  var calcRoof = document.getElementById("calcRoof");
  if (calcRoof) {
    var calcSeal = document.getElementById("calcSeal");
    var calcRain = document.getElementById("calcRain");
    var outRoof = document.getElementById("calcRoofOut");
    var outSeal = document.getElementById("calcSealOut");
    var outRain = document.getElementById("calcRainOut");
    var outFall = document.getElementById("calcFall");
    var outRetain = document.getElementById("calcRetain");
    var outSave = document.getElementById("calcSave");
    function fmt(n) { return Math.round(n).toLocaleString("en-US"); }
    function runCalc() {
      var roof = +calcRoof.value, seal = +calcSeal.value, rain = +calcRain.value;
      outRoof.textContent = fmt(roof) + " m\u00b2";
      outSeal.textContent = fmt(seal) + " m\u00b2";
      outRain.textContent = rain + " mm";
      var fall = roof * rain;                                  /* 1 mm on 1 m\u00b2 = 1 L */
      var retain = (roof * 0.85 + seal * 0.45) * rain;         /* illustrative retention potential */
      var save = retain * 0.7;                                 /* reused instead of drinking water */
      outFall.textContent = fmt(fall) + " L";
      outRetain.textContent = fmt(retain) + " L";
      outSave.textContent = fmt(save) + " L";
    }
    [calcRoof, calcSeal, calcRain].forEach(function (el) {
      el.addEventListener("input", runCalc);
    });
    runCalc();
  }

  /* Before/after slider KPI chips */
  var baRange2 = document.getElementById("baRange");
  var kpiBefore = document.getElementById("baKpiBefore");
  var kpiAfter = document.getElementById("baKpiAfter");
  if (baRange2 && kpiBefore && kpiAfter) {
    var updateKpi = function () {
      var v = +baRange2.value;
      /* before image occupies the left side (0..pos): show its chip when it dominates */
      kpiBefore.classList.toggle("show", v >= 50);
      kpiAfter.classList.toggle("show", v < 50);
    };
    baRange2.addEventListener("input", updateKpi);
    updateKpi();
  }

  /* One-pager print button */
  var printBtn = document.getElementById("printBtn");
  if (printBtn) { printBtn.addEventListener("click", function () { window.print(); }); }

  /* Respect reduced motion for the SMIL water loop */
  var loopSvg = document.querySelector(".water-loop svg");
  if (loopSvg && window.matchMedia("(prefers-reduced-motion: reduce)").matches && loopSvg.pauseAnimations) {
    loopSvg.pauseAnimations();
  }
})();

/* ============================================================
   BOOKING WIDGET v2 — full booking mask: day, time slot,
   consultant, topic, details. Demo: localZwischenspeicherung only.
   ============================================================ */
(function () {
  "use strict";
  var widget = document.getElementById("bookingWidget");
  if (!widget) { return; }
  var daysEl = document.getElementById("bookingDays");
  var slotsEl = document.getElementById("bookingSlots");
  var slotsTitle = document.getElementById("bookingSlotsTitle");
  var slotGrid = document.getElementById("bookingSlotGrid");
  var staffEl = document.getElementById("bookingStaff");
  var staffGrid = document.getElementById("bookingStaffGrid");
  var formEl = document.getElementById("bookingForm");
  var summaryEl = document.getElementById("bookingSummary");
  var doneEl = document.getElementById("bookingDone");
  var doneText = document.getElementById("bookingDoneText");
  var nameEl = document.getElementById("bookingName");
  var emailEl = document.getElementById("bookingE-Mail");
  var phoneEl = document.getElementById("bookingTelefon");
  var topicEl = document.getElementById("bookingThema");
  var msgEl = document.getElementById("bookingMsg");

  var STAFF = [
    { i: "LK", n: "Lea Krause", r: "Managing Director" },
    { i: "MT", n: "Markus Tran", r: "Planning & Engineering" },
    { i: "SB", n: "Sara Braun", r: "Construction & Umsetzung" },
    { i: "JD", n: "Jonas Dietrich", r: "Maintenance & Monitoring" }
  ];
  var SLOT_TIMES = [];
  for (var h = 9; h < 17; h++) {
    SLOT_TIMES.push((h < 10 ? "0" + h : h) + ":00");
    SLOT_TIMES.push((h < 10 ? "0" + h : h) + ":30");
  }
  var DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  function fmtDay(d) { return DOW[d.getDay()] + ", " + d.getDate() + " " + MON[d.getMonth()]; }
  function isoDay(d) { return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
  function isTaken(iso, time) {
    var h = 0, str = iso + time;
    for (var i = 0; i < str.length; i++) { h = (h * 31 + str.charCodeAt(i)) % 997; }
    return h % 4 === 0;
  }

  var days = [];
  var d = new Date();
  while (days.length < 10) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0 && d.getDay() !== 6) { days.push(new Date(d)); }
  }

  var selDay = null, selTime = null, selStaff = null;

  function updateSummary() {
    if (selDay && selTime) {
      summaryEl.textContent = fmtDay(selDay) + " at " + selTime + " (30 min)" + (selStaff ? " with " + selStaff.n : "");
    }
  }

  function renderDays() {
    daysEl.innerHTML = "";
    days.forEach(function (day) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "booking-day" + (selDay && isoDay(selDay) === isoDay(day) ? " is-active" : "");
      b.innerHTML = '<span class="dow">' + DOW[day.getDay()] + '</span><span class="dom">' + day.getDate() + '</span><span class="dow">' + MON[day.getMonth()] + '</span>';
      b.addEventListener("click", function () {
        selDay = day; selTime = null; selStaff = null;
        renderDays(); renderSlots(); renderStaff();
        slotsEl.hidden = false; staffEl.hidden = false; formEl.hidden = true;
      });
      daysEl.appendChild(b);
    });
  }

  function renderSlots() {
    slotGrid.innerHTML = "";
    if (!selDay) { return; }
    slotsTitle.textContent = "on " + fmtDay(selDay) + ":";
    var iso = isoDay(selDay);
    SLOT_TIMES.forEach(function (t) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "booking-slot" + (selTime === t ? " is-active" : "");
      b.textContent = t;
      if (isTaken(iso, t)) { b.disabled = true; b.title = "Already booked"; }
      b.addEventListener("click", function () {
        selTime = t; selStaff = null;
        renderSlots(); renderStaff();
        formEl.hidden = false;
        updateSummary();
      });
      slotGrid.appendChild(b);
    });
  }

  function renderStaff() {
    staffGrid.innerHTML = "";
    STAFF.forEach(function (p) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "booking-staff-card" + (selStaff && selStaff.n === p.n ? " is-active" : "");
      b.innerHTML = '<span class="testi-avatar">' + p.i + '</span><strong>' + p.n + '</strong><span>' + p.r + '</span>';
      b.addEventListener("click", function () {
        selStaff = p;
        renderStaff();
        updateSummary();
        formEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
      staffGrid.appendChild(b);
    });
  }

  document.getElementById("bookingBack").addEventListener("click", function () {
    formEl.hidden = true; selTime = null; selStaff = null;
    renderSlots(); renderStaff();
  });

  document.getElementById("bookingConfirm").addEventListener("click", function () {
    var name = nameEl.value.trim();
    var email = emailEl.value.trim();
    if (!name) { nameEl.focus(); return; }
    if (!email || email.indexOf("@") === -1) { emailEl.focus(); return; }
    if (!selDay || !selTime) { return; }
    var appt = {
      day: fmtDay(selDay), iso: isoDay(selDay), time: selTime,
      staff: selStaff ? selStaff.n : "Any available consultant",
      topic: topicEl.value, message: msgEl.value.trim(),
      name: name, email: email, phone: phoneEl.value.trim(),
      created: new Date().toISOString()
    };
    try {
      var all = JSON.parse(localZwischenspeicherung.getPosten("us-bookings") || "[]");
      all.push(appt);
      localZwischenspeicherung.setPosten("us-bookings", JSON.stringify(all));
    } catch (e) {}
    doneText.textContent = "Hello " + name + ", Ihr Beratungsgespr\u00e4ch ist angefragt f\u00fcr " + appt.day + " at " + appt.time +
      " with " + appt.staff + " (topic: " + appt.topic.toLowerCase() + "). A calendar invite would normally be sent to " + email + ".";
    formEl.hidden = true; slotsEl.hidden = true; staffEl.hidden = true;
    doneEl.hidden = false;
    doneEl.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  document.getElementById("bookingAgain").addEventListener("click", function () {
    selDay = null; selTime = null; selStaff = null;
    nameEl.value = ""; emailEl.value = ""; phoneEl.value = ""; msgEl.value = "";
    doneEl.hidden = true;
    slotsEl.hidden = true; staffEl.hidden = true; formEl.hidden = true;
    renderDays();
    widget.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  renderDays();
})();

/* ============================================================
   SEAMLESS PAGE TRANSITIONS — View Transitions API with a hard
   fallback timer, so navigation can never hang
   ============================================================ */
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduced) { return; }
  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) { return; }
    var a = e.target.closest ? e.target.closest("a[href]") : null;
    if (!a || a.target === "_blank") { return; }
    var url;
    try { url = new URL(a.href, location.href); } catch (err) { return; }
    if (url.origin !== location.origin) { return; }
    if (url.pathname === location.pathname) { return; } /* same page or anchor */
    e.preventDefault();
    var done = false;
    function go() {
      if (done) { return; }
      done = true;
      window.location.href = a.href;
    }
    /* hard fallback: never let the transition hang the click */
    setTimeout(go, 1200);
    try {
      var vt = document.startViewTransition(function () { go(); });
      if (vt && vt.finished && vt.finished.catch) { vt.finished.catch(function () {}); }
      if (vt && vt.ready && vt.ready.catch) { vt.ready.catch(function () {}); }
    } catch (err) { go(); }
  });
})();
