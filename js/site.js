// Celia & Brian — scripts communs à toutes les pages. Aucune dépendance externe.
// Chaque bloc vérifie que ses éléments existent : une page sans carte ou sans bouton flottant ne plante pas.
{
  const menu = document.getElementById('menu');
  const ouvrir = document.getElementById('ouvrir-menu');
  const fermer = document.getElementById('fermer-menu');
  const flottant = document.getElementById('flottant');
  const setMenu = (ouvert) => {
    if (!menu) return;
    menu.classList.toggle('ouvert', ouvert);
    ouvrir.setAttribute('aria-expanded', String(ouvert));
    document.body.style.overflow = ouvert ? 'hidden' : '';
    (ouvert ? fermer : ouvrir).focus();
  };
  if (menu && ouvrir && fermer) {
    ouvrir.addEventListener('click', () => setMenu(true));
    fermer.addEventListener('click', () => setMenu(false));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('ouvert')) setMenu(false); });
    menu.addEventListener('click', (e) => { if (e.target.closest('a[aria-current]')) setMenu(false); });
  }

  // Le bouton flottant se cache quand le bloc « Je réponds » est à l'écran
  const blocRsvp = document.getElementById('rsvp');
  if (flottant && blocRsvp && 'IntersectionObserver' in window) {
    const vus = new Set();
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((en) => en.isIntersecting ? vus.add(en.target) : vus.delete(en.target));
      flottant.classList.toggle('cache', vus.size > 0);
    }, { threshold: 0.25 });
    obs.observe(blocRsvp);
  }

  // Carte : rien n'est chargé chez Google avant le clic (pas de cookies sans action)
  const zone = document.getElementById('carte');
  const btnCarte = document.getElementById('charger-carte');
  if (zone && btnCarte) btnCarte.addEventListener('click', () => {
    const q = encodeURIComponent('Domaine du Petit Moiré, Sœurdres, 49330 Les Hauts-d’Anjou');
    const f = document.createElement('iframe');
    f.src = 'https://maps.google.com/maps?q=' + q + '&z=13&output=embed';
    f.title = 'Carte Google Maps du Domaine du Petit Moiré';
    f.loading = 'lazy';
    f.referrerPolicy = 'no-referrer-when-downgrade';
    const ext = document.createElement('a');
    ext.className = 'carte__ext';
    ext.href = 'https://www.google.com/maps/search/?api=1&query=' + q;
    ext.target = '_blank';
    ext.rel = 'noopener';
    ext.textContent = 'Ouvrir dans Maps ↗';
    zone.replaceChildren(f, ext);
  });

  // Pages pas encore en ligne : petit message au lieu d'une page d'erreur
  const toast = document.getElementById('toast');
  let t;
  document.querySelectorAll('[data-todo]').forEach((a) => a.addEventListener('click', (e) => {
    if (!toast) return;
    e.preventDefault();
    const label = a.textContent.trim();
    toast.textContent = /répond|viens/i.test(label) ? 'Le formulaire de réponse ouvre très bientôt.'
      : a.lang === 'en' ? 'English version coming soon.'
      : 'Cette page arrive très bientôt.';
    toast.classList.add('vu');
    clearTimeout(t);
    t = setTimeout(() => toast.classList.remove('vu'), 2600);
  }));
}
