// 語言切換：網址 ?lang=zh／en／ja 優先，否則跟瀏覽器語言；揀咗會記住（localStorage）
(function () {
  var LANGS = ["zh", "en", "ja"];
  var root = document.documentElement;
  root.classList.add("js");
  function pick() {
    var q = new URLSearchParams(location.search).get("lang");
    if (LANGS.indexOf(q) >= 0) return q;
    try {
      var s = localStorage.getItem("np_lang");
      if (LANGS.indexOf(s) >= 0) return s;
    } catch (e) {}
    var n = (navigator.language || "en").toLowerCase();
    if (n.indexOf("zh") === 0) return "zh";
    if (n.indexOf("ja") === 0) return "ja";
    return "en";
  }
  function apply(l) {
    root.lang = l === "zh" ? "zh-Hant" : l;
    document.querySelectorAll("[data-lang]").forEach(function (el) {
      el.classList.toggle("on", el.getAttribute("data-lang") === l);
    });
    document.querySelectorAll("nav.lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-set") === l ? "true" : "false");
    });
    var t = document.querySelector('meta[name="title-' + l + '"]');
    if (t) document.title = t.getAttribute("content");
  }
  document.addEventListener("DOMContentLoaded", function () {
    apply(pick());
    document.querySelectorAll("nav.lang button").forEach(function (b) {
      b.addEventListener("click", function () {
        var l = b.getAttribute("data-set");
        try { localStorage.setItem("np_lang", l); } catch (e) {}
        apply(l);
      });
    });
  });
})();
