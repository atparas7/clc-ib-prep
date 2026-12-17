/* Light / dark mode for the material pages (books, worksheets & tests, question bank).
   Uses the same saved choice as the platform (localStorage "clc_theme"), follows the system setting when nothing is saved,
   stays in sync with the platform's 🌙 button (storage event) and adds its own button. Printing is always light (CSS is screen-only). */
(function(){
  var KEY = "clc_theme", root = document.documentElement;
  function saved(){ try{ return localStorage.getItem(KEY); }catch(e){ return null; } }
  function sys(){ return !!(window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches); }
  function cur(){ var t = saved(); return t === "dark" || t === "light" ? t : (sys() ? "dark" : "light"); }
  function icon(){ return cur() === "dark" ? "☀️" : "🌙"; }
  function apply(){
    root.setAttribute("data-theme", cur());
    var b = document.getElementById("ap-theme-btn"); if (b) b.textContent = icon();
  }
  apply();
  window.addEventListener("storage", function(e){ if (e.key === KEY) apply(); });
  if (window.matchMedia) matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function(){ if (!saved()) apply(); });
  document.addEventListener("DOMContentLoaded", function(){
    var kind = document.querySelector(".bk") ? "book" : document.querySelector(".page") ? "paper" : document.querySelector("aside #tot, #qlist") ? "qb" : "other";
    root.setAttribute("data-kind", kind);
    var b = document.createElement("button");
    b.id = "ap-theme-btn"; b.type = "button"; b.title = "Light / dark mode"; b.setAttribute("aria-label", "Light or dark mode");
    b.textContent = icon();
    b.onclick = function(){ try{ localStorage.setItem(KEY, cur() === "dark" ? "light" : "dark"); }catch(e){} apply(); };
    var bar = document.getElementById("bar"), head = document.querySelector("header");
    if (bar) bar.appendChild(b); else if (head){ head.style.position = "relative"; b.className = "in-head"; head.appendChild(b); } else { b.className = "float"; document.body.appendChild(b); }
  });
})();
