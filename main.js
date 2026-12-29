(function () {
  window.requestAnimationFrame(function () {
    document.body.classList.add("is-ready");
  });

  // 年龄按格里历平均年长换算，保留 8 位小数并持续刷新
  var ageEl = document.getElementById("age-value");
  if (ageEl) {
    var born = Date.UTC(1995, 10, 30, 16, 0, 0); // 1995-12-01 00:00 UTC+8
    var yearMs = 365.2425 * 24 * 60 * 60 * 1000;
    var tick = function () {
      ageEl.textContent = ((Date.now() - born) / yearMs).toFixed(8);
    };
    tick();
    window.setInterval(tick, 100);
  }

  var desc = document.getElementById("desc");
  var open = document.getElementById("open-tool");
  if (!desc || !open) return;

  var tools = {
    folio: {
      locked: false,
      href: "./folio.html",
      open: "Read about Folio",
      desc: "Handwritten e-cards. Choose the paper, write the letter, seal it with wax, and wait for a reply."
    },
    acost: {
      locked: true,
      href: "",
      open: "",
      desc: "aCost is locked. Categories and recognition."
    },
    dividends: {
      locked: true,
      href: "",
      open: "",
      desc: "Dividends is locked. High-dividend screens, Bollinger timing, and grid rules."
    }
  };

  var current = "folio";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function plate(name) {
    return document.querySelector('[data-plate="' + name + '"]');
  }

  function setCopy(name) {
    var tool = tools[name];
    desc.textContent = tool.desc;
    if (tool.locked) {
      open.hidden = true;
      open.removeAttribute("href");
    } else {
      open.hidden = false;
      open.textContent = tool.open;
      open.href = tool.href;
    }
    document.querySelectorAll(".item").forEach(function (btn) {
      var on = btn.getAttribute("data-tool") === name;
      btn.classList.toggle("is-on", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  function show(name) {
    if (name === current) return;
    var outgoing = plate(current);
    var incoming = plate(name);
    current = name;
    setCopy(name);

    if (reduceMotion) {
      outgoing.hidden = true;
      outgoing.classList.remove("is-active", "is-leaving", "is-entering");
      incoming.hidden = false;
      incoming.classList.add("is-active");
      return;
    }

    outgoing.classList.remove("is-active", "is-entering");
    outgoing.classList.add("is-leaving");
    desc.classList.remove("is-swap");
    open.classList.remove("is-swap");
    void desc.offsetWidth;
    desc.classList.add("is-swap");
    if (!open.hidden) open.classList.add("is-swap");

    window.setTimeout(function () {
      outgoing.hidden = true;
      outgoing.classList.remove("is-leaving");
      incoming.hidden = false;
      incoming.classList.remove("is-leaving");
      incoming.classList.add("is-active", "is-entering");
    }, 280);
  }

  document.querySelectorAll(".item").forEach(function (btn) {
    btn.addEventListener("click", function () {
      show(btn.getAttribute("data-tool"));
    });
  });
})();
