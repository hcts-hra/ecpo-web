// Shared header, footer and lists. Each page sets <body data-page="...">.
(function () {
  var DB = "https://ecpo.cats.uni-heidelberg.de/ecpo/";
  var page = document.body.getAttribute("data-page");
  var menu = [["home", "index.html", "Home"], ["news", "news.html", "News"],
              ["topics", "topics.html", "Topics"],
              ["db", DB, "Database"]];

  document.getElementById("header").innerHTML =
    '<div class="row head"><a class="brand" href="index.html"><img class="logo" src="assets/ecpo-logo.png" alt="Early Chinese Periodicals Online"><span class="sash">News &middot; GitHub</span></a>' +
    '<nav>' + menu.map(function (m) {
      var on = m[0] === page ? ' class="active" aria-current="page"' : '';
      return '<a href="' + m[1] + '"' + on + '><span class="arrow"></span>' + m[2] + '</a>';
    }).join('') + '</nav></div><button id="pull" type="button" aria-label="Show header and menu"></button>';

  var header = document.getElementById("header"), openedAt = 0;
  function onScroll() {
    // ignore the first pixels after opening, so a trembling touchpad does not close it at once
    if (header.classList.contains("open") && Math.abs(window.scrollY - openedAt) < 20) return;
    header.classList.remove("open");
    header.classList.toggle("stuck", window.scrollY >= 257);
  }
  document.getElementById("pull").addEventListener("click", function () {
    openedAt = window.scrollY;
    header.classList.add("open");
  });
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  document.getElementById("footer").innerHTML =
    '<div class="legal">&copy; University of Heidelberg &middot; <a href="' + DB + '">ECPO database</a> &middot; <a href="https://www.uni-heidelberg.de/en/imprint">Imprint</a> &middot; <a href="privacy.html">Privacy</a></div>' +
    '<div class="partners"><div class="row">' +
    '<a href="https://konfuzius-institut-heidelberg.de/"><img src="assets/konfuzius.png" alt="Konfuzius Institut"></a>' +
    '<a href="https://www.hcts.uni-heidelberg.de/"><img src="assets/htcs.png" alt="Heidelberg Centre for Transcultural Studies"></a>' +
    '</div></div>';

  function day(iso) {
    return new Date(iso + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  }
  function fill(id, html) { var el = document.getElementById(id); if (el) el.innerHTML = html; }
  var CATS = ["Content", "Features", "Editing", "Maintenance", "Project"];
  function tag(c) { return '<span class="tag' + (c === "Maintenance" ? ' maint' : '') + '">' + c + '</span>'; }
  // one feed: announcements (news.js) and bundled updates (updates.js), newest first
  function feed(list) {
    return list.map(function (e) {
      if (e.items) {
        var note = e.note ? '<p class="note">' + e.note + (e.link ? ' <a href="' + e.link + '">More information</a>' : '') + '</p>' : '';
        return '<article class="entry" data-cats="' + e.items.map(function (i) { return i[0]; }).join(' ') + '"><p class="date">' + day(e.date) + '</p><h2>Updates</h2>' + note +
          '<ul class="changes">' + e.items.map(function (i) { return '<li>' + tag(i[0]) + '<span>' + i[1] + '</span></li>'; }).join('') + '</ul></article>';
      }
      return '<article class="entry" data-cats="' + e.cat + '"><p class="date">' + day(e.date) + '</p><h2>' + e.title + '</h2><p>' + tag(e.cat) + ' ' + e.text + '</p></article>';
    }).join('');
  }
  function filters() {
    var box = document.getElementById("filters"), all = document.getElementById("news-all");
    if (!box || !all) return;
    box.innerHTML = ["All"].concat(CATS).map(function (c, k) {
      return '<button type="button" class="filter' + (k ? '' : ' on') + '" data-cat="' + c + '">' + c + '</button>';
    }).join('');
    box.addEventListener("click", function (ev) {
      var c = ev.target.getAttribute("data-cat");
      if (!c) return;
      Array.prototype.forEach.call(box.children, function (b) { b.classList.toggle("on", b === ev.target); });
      Array.prototype.forEach.call(all.children, function (a) {
        var has = c === "All" || (" " + a.getAttribute("data-cats") + " ").indexOf(" " + c + " ") >= 0;
        a.style.display = has ? "" : "none";
        // inside a bundle, hide the lines of other categories
        Array.prototype.forEach.call(a.querySelectorAll("li"), function (li) {
          li.style.display = c === "All" || li.firstChild.textContent === c ? "" : "none";
        });
      });
    });
  }

  function topics(list) {
    return list.map(function (t) {
      return '<article class="entry"><h2><a href="' + t.file + '">' + t.title + '</a></h2><p>' + t.text + '</p><p class="date">Status: ' + day(t.date) + '</p></article>';
    }).join('');
  }

  var N = window.ECPO_NEWS || [], U = window.ECPO_UPDATES || [], T = window.ECPO_TOPICS || [];
  var ALL = N.concat(U).sort(function (x, y) { return x.date < y.date ? 1 : x.date > y.date ? -1 : 0; });
  fill("topics-all", topics(T));
  if (U.length) fill("status", "Last update of the live system: <strong>" + day(U[0].date) + "</strong>");
  fill("news-latest", feed(ALL.slice(0, 4)));
  fill("news-all", feed(ALL));
  filters();

  var a = document.createElement("script");   // optional statistics, only after consent
  a.src = "analytics.js";
  document.body.appendChild(a);
})();
