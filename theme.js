(function () {
  var d = document.getElementById("theme-dark"), l = document.getElementById("theme-light"), de = document.documentElement;
  if (!d || !l) return;
  var cur = "light";
  try { if (localStorage.getItem("theme") === "dark") cur = "dark"; } catch (e) {}
  function apply(n) {
    cur = n; d.disabled = n !== "dark"; l.disabled = n === "dark"; de.dataset.theme = n;
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = n === "dark" ? "#07040d" : "#f5f1ff";
    var b = document.getElementById("themebtn");
    if (b) { b.setAttribute("aria-label", n === "dark" ? "Switch to light theme" : "Switch to dark theme"); b.setAttribute("aria-pressed", String(n === "dark")); }
  }
  apply(cur);
  function build() {
    var lq = document.createElement("div"); lq.className = "liquid"; lq.setAttribute("aria-hidden", "true");
    lq.innerHTML = "<i></i><i></i><i></i><i class=\"follow\"></i>"; document.body.insertBefore(lq, document.body.firstChild);
    var b = document.createElement("button"); b.id = "themebtn"; b.type = "button"; b.className = "tbtn";
    b.innerHTML = '<svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg><svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
    b.addEventListener("click", function () {
      var n = cur === "dark" ? "light" : "dark"; de.classList.add("tswitch"); apply(n); setTimeout(function () { de.classList.remove("tswitch"); }, 80);
      try { localStorage.setItem("theme", n); } catch (e) {}
      window.dispatchEvent(new Event("themechange"));
    });
    document.body.appendChild(b); apply(cur);
    var f = lq.querySelector(".follow");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(pointer: fine)").matches) return;
    var tx = innerWidth / 2, ty = innerHeight / 2, x = tx, y = ty, r = f.offsetWidth / 2;
    var moving = false;
    function loop() {
      x += (tx - x) * 0.06; y += (ty - y) * 0.06; f.style.transform = "translate3d(" + (x - r) + "px," + (y - r) + "px,0)";
      moving = Math.abs(tx - x) + Math.abs(ty - y) > 0.5; // rest once it has caught up
      if (moving) requestAnimationFrame(loop);
    }
    addEventListener("pointermove", function (e) { tx = e.clientX; ty = e.clientY; if (!moving) { moving = true; requestAnimationFrame(loop); } }, { passive: true });
    loop();
  }
  if (document.body) build(); else document.addEventListener("DOMContentLoaded", build);
})();
