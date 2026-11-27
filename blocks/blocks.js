/* Fizz & Fibs embed script: pause control for the hero video, and the sticky buy bar on phones.
   Pasted inside the hero and last-call embed blocks; safe to load twice. */
(function () {
  if (window.__fzBlocks) return; window.__fzBlocks = true;
  function ready(fn) { if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }
  ready(function () {
    var hero = document.getElementById('fzf-hero');
    if (hero) {
      var v = hero.querySelector('.fz-video'), b = hero.querySelector('.fz-pause');
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      function sync() { var paused = v.paused; b.textContent = paused ? 'Play' : 'Pause'; b.setAttribute('aria-pressed', String(paused)); b.setAttribute('aria-label', paused ? 'Play the video' : 'Pause the video'); }
      if (reduce) { v.removeAttribute('autoplay'); v.pause(); }
      b.addEventListener('click', function () { if (v.paused) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); });
      v.addEventListener('play', sync); v.addEventListener('pause', sync); sync();
    }
    var bar = document.querySelector('#fzf-cta .fz-sticky');
    var rows = Array.prototype.slice.call(document.querySelectorAll('[data-sticky-watch], #fzf-editions .fz-ed .fz-buy'));
    if (!bar || !rows.length || !('IntersectionObserver' in window)) return;
    var seen = new Map();
    var heroRow = rows[0];
    function update() {
      var anyVisible = false; seen.forEach(function (v) { if (v) anyVisible = true; });
      var pastHero = heroRow.getBoundingClientRect().bottom < 0;
      var on = pastHero && !anyVisible;
      bar.classList.toggle('is-on', on);
    }
    var io = new IntersectionObserver(function (entries) { entries.forEach(function (e) { seen.set(e.target, e.isIntersecting); }); update(); });
    rows.forEach(function (r) { io.observe(r); });
    window.addEventListener('scroll', update, { passive: true });
  });
})();
