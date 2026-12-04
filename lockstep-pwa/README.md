# LockStep

Strona startowa (PWA) systemu LockStep firmy Mr Lock. Po dodaniu do ekranu głównego działa jak aplikacja:
ma własną ikonę i otwiera się na pełnym ekranie.

To repozytorium zawiera tylko pliki statyczne (ekran startowy, ikony, manifest, service worker).
Nie ma tu żadnych danych ani haseł: aplikacja i dane działają w Google Apps Script i Arkuszu Google.

- `config.js`: adres wdrożenia Apps Script. Zmieniasz go tylko przy nowym adresie `/exec`.
- `sw.js`: przy zmianie plików podbij `VERSION`, żeby telefony pobrały nową wersję.

Kod źródłowy aplikacji jest w prywatnym repozytorium. Pliki tutaj są kopią jego folderu `pwa/`.
