/*
 * Konfiguracja nakładki LockStep. Jedyny plik, który zmieniasz przy nowym wdrożeniu Apps Script.
 * W pełnym PWA ten sam adres posłuży jako adres API (interfejs będzie tu, a Apps Script tylko odpowie danymi).
 */
window.LOCKSTEP = {
  // Adres wdrożenia Apps Script (kończy się na /exec).
  appUrl: 'https://script.google.com/macros/s/AKfycbywCdgp2bg5Djy0hBPo1j1SnaeGLliZu9so-B-VZiK4vvlFshSau1MbdxdNmU0diJxv/exec',
  // Tryb: 'frame' = aplikacja Apps Script w ramce (teraz). Później 'app' = interfejs z tego repozytorium.
  mode: 'frame',
};
