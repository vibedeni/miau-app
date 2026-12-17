// Înregistrare Service Worker (PWA offline)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').then(reg => {
      // Forțează verificarea unui nou SW la fiecare încărcare (important pe iOS)
      reg.update();
    }).catch(err => console.log('SW error:', err));

    // Când un nou SW preia controlul, reîncarcă pagina ca să servească fișierele noi din cache.
    // Doar la actualizare: la prima instalare pagina e deja cea nouă, nu o reîncărcăm degeaba.
    const aveaSW = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!aveaSW) return;
      window.location.reload();
    });
  });
}
