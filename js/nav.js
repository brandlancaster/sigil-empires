(function () {
  var button = document.querySelector(".nav-toggle");
  var nav = document.querySelector("#site-nav");
  var label = document.querySelector(".nav-toggle-label");
  if (!button || !nav) return;

  function setOpen(open) {
    nav.classList.toggle("is-open", open);
    button.setAttribute("aria-expanded", open ? "true" : "false");
    if (label) label.textContent = open ? "Close" : "Menu";
  }

  button.addEventListener("click", function () {
    setOpen(button.getAttribute("aria-expanded") !== "true");
  });

  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) setOpen(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setOpen(false);
  });
})();

(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var photo = document.querySelector(".hall-hero .scene-photo img");
  if (photo && !reduce && !window.matchMedia("(pointer: coarse)").matches) {
    photo.style.transform = "scale(1.08)";
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var y = Math.min(window.scrollY, window.innerHeight);
        photo.style.transform = "translate3d(0," + (y * 0.16).toFixed(1) + "px,0) scale(1.08)";
        ticking = false;
      });
    }, { passive: true });
  }

  var canvas = document.querySelector(".embers");
  if (!canvas || reduce) return;
  var ctx = canvas.getContext("2d");
  if (!ctx) return;
  var parent = canvas.parentElement;
  var parts = [];
  var loopOn = false;

  function resize() {
    canvas.width = parent.clientWidth;
    canvas.height = parent.clientHeight;
  }
  function spawn(anywhere) {
    return {
      x: Math.random(),
      y: anywhere ? Math.random() : 1.05,
      r: Math.random() * 1.5 + 0.4,
      v: Math.random() * 0.28 + 0.06,
      a: Math.random() * 0.45 + 0.12
    };
  }
  function frame() {
    if (!loopOn) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      p.y -= p.v / 120;
      p.x += Math.sin(p.y * 14) * 0.0006;
      if (p.y < -0.04) parts[i] = spawn(false);
      ctx.beginPath();
      ctx.fillStyle = "rgba(255," + (140 + p.r * 40) + ",50," + p.a + ")";
      ctx.arc(p.x * canvas.width, p.y * canvas.height, p.r, 0, 6.2832);
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  resize();
  for (var n = 0; n < 32; n++) parts.push(spawn(true));
  window.addEventListener("resize", resize);
  if ("IntersectionObserver" in window) {
    var watch = new IntersectionObserver(function (entries) {
      var on = entries[0].isIntersecting;
      if (on && !loopOn) {
        loopOn = true;
        requestAnimationFrame(frame);
      } else if (!on) {
        loopOn = false;
      }
    });
    watch.observe(parent);
  } else {
    loopOn = true;
    requestAnimationFrame(frame);
  }
})();
