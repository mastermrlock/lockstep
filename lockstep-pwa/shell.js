/*
 * Nakładka LockStep: ekran startowy, ramka z aplikacją Apps Script, ekran „brak internetu”.
 * W pełnym PWA (mode: 'app') ten plik zamiast ramki uruchomi interfejs z tego repozytorium.
 */
(function () {
  var cfg = window.LOCKSTEP || {};
  var frame = document.getElementById('app');
  var splash = document.getElementById('splash');
  var offline = document.getElementById('offline');
  var slow = document.getElementById('slow');
  var timer = null, loaded = false;

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function (e) { console.warn('SW', e); });
    });
  }

  function show(el, on) { el.hidden = !on; }

  function start() {
    if (!navigator.onLine) { show(offline, true); show(splash, false); return; }
    show(offline, false);
    show(splash, true);
    splash.classList.remove('fade');
    slow.hidden = true;
    loaded = false;
    clearTimeout(timer);
    timer = setTimeout(function () { if (!loaded) slow.hidden = false; }, 10000);
    // Fragment adresu (#/szkolenia/…) przechodzi do aplikacji: linki z maili otwierają właściwy ekran.
    frame.src = cfg.appUrl + (location.hash || '');
    frame.hidden = false;
  }

  frame.addEventListener('load', function () {
    if (!frame.src) return;
    loaded = true;
    clearTimeout(timer);
    splash.classList.add('fade');
    setTimeout(function () { show(splash, false); }, 300);
  });

  document.getElementById('retry').addEventListener('click', start);
  window.addEventListener('online', function () { if (!loaded) start(); });
  window.addEventListener('offline', function () { if (!loaded) { show(offline, true); show(splash, false); } });

  if (cfg.mode === 'frame') start();
})();
