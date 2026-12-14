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
  // Lien d'intégration fourni par Google Maps (fiche « Domaine du petit Moiré - Créa'nim »)
  const EMBED = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3182.942034192384!2d-0.6090957232943799!3d47.736552878994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x480860ee928a46a5%3A0xfe11d41fd421b7ca!2sDomaine%20du%20petit%20Moir%C3%A9%20-%20Cr%C3%A9a\'nim!5e1!3m2!1sfr!2sfr!4v1797246160600!5m2!1sfr!2sfr';
  const FICHE = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Domaine du petit Moiré - Créa\'nim, Sœurdres');
  if (zone && btnCarte) btnCarte.addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.src = EMBED;
    f.title = 'Carte Google Maps du Domaine du Petit Moiré';
    f.loading = 'lazy';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    const ext = document.createElement('a');
    ext.className = 'carte__ext';
    ext.href = FICHE;
    ext.target = '_blank';
    ext.rel = 'noopener';
    ext.textContent = 'Ouvrir dans Maps ↗';
    zone.replaceChildren(f, ext);
  });

  // Pages pas encore en ligne : petit message au lieu d'une page d'erreur
  const toast = document.getElementById('toast');
  let t;
  const dire = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('vu');
    clearTimeout(t);
    t = setTimeout(() => toast.classList.remove('vu'), 2600);
  };

  // Infos pratiques : copier l'adresse du Domaine
  const copier = document.getElementById('copier-adresse');
  if (copier) copier.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(copier.dataset.adresse); dire('Adresse copiée.'); }
    catch { dire(copier.dataset.adresse); }
  });

  // Infos pratiques : 6 adresses visibles, les autres derrière un bouton (sans JS, tout est visible)
  const liste = document.getElementById('adresses');
  const plus = document.getElementById('plus-adresses');
  if (liste && plus) {
    liste.classList.add('replie');
    plus.hidden = false;
    plus.addEventListener('click', () => {
      liste.classList.remove('replie');
      plus.hidden = true;
      const premiere = liste.querySelector('.adr--plus a');
      if (premiere) premiere.focus({ preventScroll: true });
    });
  }
  document.querySelectorAll('[data-todo]').forEach((a) => a.addEventListener('click', (e) => {
    if (!toast) return;
    e.preventDefault();
    const label = a.textContent.trim();
    toast.textContent = a.dataset.todo ? a.dataset.todo
      : /répond|viens/i.test(label) ? 'Le formulaire de réponse ouvre très bientôt.'
      : a.lang === 'en' ? 'English version coming soon.'
      : 'Cette page arrive très bientôt.';
    toast.classList.add('vu');
    clearTimeout(t);
    t = setTimeout(() => toast.classList.remove('vu'), 2600);
  }));
}
