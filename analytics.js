// Optional Google Analytics 4, loaded only after consent. Without consent no Google script is
// requested and no cookie is set. The choice is kept in localStorage ("ecpo-analytics").
(function () {
  var ID = "G-G8LHW0T9G8", KEY = "ecpo-analytics";
  if (location.hostname !== "hcts-hra.github.io") return;               // count the live site only
  if (navigator.globalPrivacyControl) return;                           // respect Global Privacy Control

  function choice() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function store(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function load() {
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag("js", new Date());
    gtag("config", ID, { anonymize_ip: true, allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
    document.head.appendChild(s);
  }

  function banner() {
    var b = document.createElement("div");
    b.id = "consent";
    b.setAttribute("role", "dialog");
    b.setAttribute("aria-label", "Statistics consent");
    b.innerHTML = '<p>May we count visits with Google Analytics (anonymised IP, no advertising)? ' +
      'Without your consent nothing is loaded from Google. <a href="privacy.html">Privacy</a></p>' +
      '<div><button type="button" class="filter" data-v="no">Decline</button> ' +
      '<button type="button" class="filter" data-v="yes">Accept</button></div>';
    b.addEventListener("click", function (ev) {
      var v = ev.target.getAttribute && ev.target.getAttribute("data-v");
      if (!v) return;
      store(v);
      b.remove();
      if (v === "yes") load();
    });
    document.body.appendChild(b);
  }

  var c = choice();
  if (c === "yes") load();
  else if (c !== "no") banner();

  // privacy page: let visitors change their mind
  var link = document.getElementById("consent-reset");
  if (link) link.addEventListener("click", function (ev) {
    ev.preventDefault();
    try { localStorage.removeItem(KEY); } catch (e) {}
    location.reload();
  });
})();
