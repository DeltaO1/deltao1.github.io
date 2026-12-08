// Hele/tume vaade (vaikimisi tume) ja kontaktivorm
(() => {
  'use strict';
  const root = document.documentElement;
  const btn = document.getElementById('theme-toggle');
  const meta = document.querySelector('meta[name="theme-color"]');
  const sync = () => {
    const light = root.dataset.theme === 'light';
    if (btn) {
      const label = light ? btn.dataset.dark : btn.dataset.light;
      btn.setAttribute('aria-label', label);
      btn.title = label;
    }
    if (meta) meta.content = light ? '#f7f2ea' : '#0b0d1c';
  };
  if (btn) btn.addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    try { localStorage.setItem('kr-theme', next); } catch (e) {}
    sync();
  });
  sync();

  // Tagasi üles: kerib alati lehe algusesse (päis on kleepuv, seega ankur üksi ei tööta)
  document.querySelectorAll('a[href="#top"]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
    });
  });

  // Kontaktivorm: avab külastaja e-posti rakenduse valmis kirjaga (serverit pole vaja)
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const val = n => form.elements[n].value.trim();
    const lab = n => form.querySelector(`label[for="${n}"]`).textContent;
    const body = `${lab('name')}: ${val('name')}\n${lab('email')}: ${val('email')}\n\n${val('message')}`;
    location.href = `mailto:kahro.randma@rak.ee?subject=${encodeURIComponent(val('subject'))}&body=${encodeURIComponent(body)}`;
    document.getElementById('form-status').textContent = form.dataset.opening;
  });
})();
