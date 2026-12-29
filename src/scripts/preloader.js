// Runs in the head, before the first paint, so the page never flashes ahead of the preloader.
// It plays once per visit. Without this script the preloader stays hidden.
(() => {
  const root = document.documentElement;
  const visitKey = "preloader-played";
  try {
    if (sessionStorage.getItem(visitKey) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    sessionStorage.setItem(visitKey, "true");
  } catch {
    return; // Storage is blocked, so "once per visit" cannot be kept.
  }

  root.dataset.preloader = "waiting";
  const finish = () => delete root.dataset.preloader;

  document.addEventListener("DOMContentLoaded", async () => {
    // Never hold the page for a slow logo.
    const slowLogo = setTimeout(finish, 1000);
    const preloader = document.querySelector(".preloader");
    preloader.addEventListener("animationend", ({ target }) => target === preloader && finish());
    for (const action of ["pointerdown", "keydown", "wheel"]) addEventListener(action, finish, { once: true, passive: true });
    try {
      await Promise.all([...preloader.querySelectorAll("img")].map((logo) => logo.decode()));
      if (root.dataset.preloader) root.dataset.preloader = "playing";
    } catch {
      finish();
    }
    clearTimeout(slowLogo);
  });
})();
