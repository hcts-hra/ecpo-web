// Shared header, footer and lists. Each page sets <body data-page="...">.
(function () {
  var DB = "https://ecpo.cats.uni-heidelberg.de/ecpo/";
  var page = document.body.getAttribute("data-page");
  var menu = [["home", "index.html", "Home"], ["news", "news.html", "News"],
              ["updates", "updates.html", "Updates"], ["topics", "topics.html", "Topics"],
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
  function news(list) {
    return list.map(function (n) {
      return '<article class="entry"><p class="date">' + day(n.date) + '</p><h2>' + n.title + '</h2><p>' + n.text + '</p></article>';
    }).join('');
  }
  function updates(list) {
    return list.map(function (u) {
      var note = u.note ? '<p class="note">' + u.note + (u.link ? ' <a href="' + u.link + '">More information</a>' : '') + '</p>' : '';
      return '<article class="entry"><h2>' + day(u.date) + '</h2>' + note + '<ul class="changes">' + u.items.map(function (i) {
        return '<li><span class="tag' + (i[0] === "Security" ? ' sec' : '') + '">' + i[0] + '</span><span>' + i[1] + '</span></li>';
      }).join('') + '</ul></article>';
    }).join('');
  }

  function topics(list) {
    return list.map(function (t) {
      return '<article class="entry"><h2><a href="' + t.file + '">' + t.title + '</a></h2><p>' + t.text + '</p><p class="date">Status: ' + day(t.date) + '</p></article>';
    }).join('');
  }

  var N = window.ECPO_NEWS || [], U = window.ECPO_UPDATES || [], T = window.ECPO_TOPICS || [];
  fill("topics-all", topics(T));
  if (U.length) fill("status", "Last update of the live system: <strong>" + day(U[0].date) + "</strong>");
  fill("news-latest", news(N.slice(0, 3)));
  fill("news-all", news(N));
  fill("updates-latest", updates(U.slice(0, 2)));
  fill("updates-all", updates(U));
})();
