/* HeavyEquip mockup — light interactivity (no dependencies) */
(function () {
  "use strict";

  /* Mobile nav toggle */
  document.addEventListener("click", function (e) {
    var toggle = e.target.closest("[data-nav-toggle]");
    if (toggle) {
      var nav = toggle.closest(".nav");
      if (nav) nav.classList.toggle("open");
    }
  });

  /* Payment method selector */
  document.querySelectorAll("[data-methods]").forEach(function (group) {
    group.querySelectorAll(".method").forEach(function (m) {
      m.addEventListener("click", function () {
        group.querySelectorAll(".method").forEach(function (x) { x.classList.remove("selected"); });
        m.classList.add("selected");
        var ref = document.querySelector("[data-method-name]");
        if (ref) ref.textContent = m.getAttribute("data-method") || "";
        // toggle bank vs txn field if present
        var isBank = (m.getAttribute("data-method") || "").toLowerCase().indexOf("bank") > -1;
        var txn = document.querySelector("[data-field-txn]");
        var slip = document.querySelector("[data-field-slip]");
        if (txn) txn.style.display = isBank ? "none" : "block";
        if (slip) slip.style.display = isBank ? "block" : "none";
      });
    });
  });

  /* Image gallery (product detail) */
  document.querySelectorAll("[data-gallery]").forEach(function (g) {
    var main = g.querySelector("[data-gallery-main]");
    g.querySelectorAll(".thumb").forEach(function (t) {
      t.addEventListener("click", function () {
        g.querySelectorAll(".thumb").forEach(function (x) { x.classList.remove("active"); });
        t.classList.add("active");
        if (main) main.className = "product-card__media " + (t.getAttribute("data-media") || "");
      });
    });
  });

  /* Faux form submit → confirmation message (prevent real navigation only when no real href flow) */
  document.querySelectorAll("form[data-demo]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var go = f.getAttribute("data-go");
      if (go) { window.location.href = go; return; }
      var msg = f.querySelector("[data-demo-msg]");
      if (msg) { msg.style.display = "flex"; msg.scrollIntoView({ behavior: "smooth", block: "center" }); }
    });
  });

  /* Mark active nav link by filename */
  var page = (location.pathname.split("/").pop() || "index.html");
  document.querySelectorAll(".nav__links a, .side a").forEach(function (a) {
    var href = a.getAttribute("href") || "";
    if (href === page || (page === "" && href === "index.html")) a.classList.add("active");
  });
})();
