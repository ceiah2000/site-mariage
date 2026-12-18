// Celia & Brian — scripts communs à toutes les pages. Aucune dépendance externe.
// Chaque bloc vérifie que ses éléments existent : une page sans carte ou sans bouton flottant ne plante pas.
{
  const EN = document.documentElement.lang === 'en';

  // Langue : on retient la dernière langue visitée, pour renvoyer vers la bonne page « Merci » après le formulaire
  const memo = (v) => { try { if (v) sessionStorage.setItem('langue', v); return sessionStorage.getItem('langue'); } catch { return null; } };
  const surMerci = /\/merci(\.html)?$/.test(location.pathname);
  if (surMerci && !EN && memo() === 'en') location.replace('en/merci.html');
  else if (!surMerci) memo(EN ? 'en' : 'fr');
  document.querySelectorAll('[data-langue]').forEach((a) => a.addEventListener('click', () => memo(a.dataset.langue)));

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

  // Infos pratiques : sur mobile et tablette, 3 adresses par groupe puis « Voir plus » (sans JS, tout est visible)
  document.querySelectorAll('.adr-groupe').forEach((g) => {
    const items = g.querySelectorAll('.adr');
    if (items.length <= 3) return;
        const reste = items.length - 3;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'adr-plus';
    b.innerHTML = (EN ? `Show ${reste} more` : `Voir ${reste === 1 ? "l’autre adresse" : `les ${reste} autres`}`) + '<svg class="i" aria-hidden="true"><use href="#i-bas"/></svg>';
    b.addEventListener('click', () => {
      g.classList.remove('replie');
      b.remove();
      items[3].querySelector('a')?.focus({ preventScroll: true });
    });
    g.classList.add('replie');
    g.appendChild(b);
  });

  // Infos pratiques : copier l'adresse du Domaine
  const copier = document.getElementById('copier-adresse');
  if (copier) copier.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(copier.dataset.adresse); dire(EN ? 'Address copied.' : 'Adresse copiée.'); }
    catch { dire(copier.dataset.adresse); }
  });

  document.querySelectorAll('[data-todo]').forEach((a) => a.addEventListener('click', (e) => {
    if (!toast) return;
    e.preventDefault();
      toast.textContent = a.dataset.todo ? a.dataset.todo
      : EN ? 'Coming very soon.'
      : 'Cette page arrive très bientôt.';
    toast.classList.add('vu');
    clearTimeout(t);
    t = setTimeout(() => toast.classList.remove('vu'), 2600);
  }));
}
