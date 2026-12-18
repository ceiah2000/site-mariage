// Faire-part numérique : écran de chargement, puis l'enveloppe s'ouvre au clic, la carte sort,
// vient au premier plan et se retourne. « Entrer » mène à l'accueil.
// Avec « réduire les animations », on affiche directement la carte et les boutons.
{
  const fp = document.getElementById('fp');
  if (fp) {
    const EN = document.documentElement.lang === 'en';
    const charge = document.getElementById('fp-charge');
    const env = document.getElementById('fp-env');
    const carte = document.getElementById('fp-carte');
    const ouvrir = document.getElementById('fp-ouvrir');
    const retourner = document.getElementById('fp-retourner');
    const entrer = document.querySelector('#fp-suite a');
    const actions = document.querySelector('.fp__actions');
    const calme = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const etat = (e) => { fp.dataset.etat = e; };

    // Écran de chargement : au moins 1 s, et jusqu'à ce que les images soient là
    const debut = performance.now();
    const finCharge = () => setTimeout(() => charge.classList.add('fini'), calme ? 0 : Math.max(0, 1000 - (performance.now() - debut)));
    if (document.readyState === 'complete') finCharge(); else window.addEventListener('load', finCharge, { once: true });

    // Place finale de la carte : centrée au-dessus des boutons, aussi grande que l'écran le permet
    const placer = () => {
      const e = env.getBoundingClientRect();
      const w = e.width * 0.85, h = w * 1.4095;
      const baseX = e.left + e.width * 0.075 + w / 2;
      const baseY = e.top + e.height * 0.065 + h / 2;
      const haut = 56, bas = actions.getBoundingClientRect().top - 16;
      const sc = Math.min((bas - haut) / h, Math.min(window.innerWidth - 40, 460) / w);
      fp.style.setProperty('--sc', sc.toFixed(3));
      fp.style.setProperty('--tx', `${(window.innerWidth / 2 - baseX).toFixed(1)}px`);
      fp.style.setProperty('--ty', `${(haut + (bas - haut) / 2 - baseY).toFixed(1)}px`);
    };

    let lance = false;
    const lancer = () => {
      if (lance) return;
      lance = true;
      placer();
      if (calme) { etat('verso'); entrer.focus({ preventScroll: true }); return; }
      [['ouvert', 0], ['sortie', 750], ['libre', 1900], ['verso', 3300]].forEach(([e, t]) => setTimeout(() => etat(e), t));
      setTimeout(() => entrer.focus({ preventScroll: true }), 4300);
    };
    const tourner = () => {
      if (!['verso', 'recto'].includes(fp.dataset.etat)) return;
      etat(fp.dataset.etat === 'verso' ? 'recto' : 'verso');
      retourner.textContent = fp.dataset.etat === 'verso'
        ? (EN ? 'Turn the card over' : 'Retourner le faire-part')
        : (EN ? 'Back to the details' : 'Revoir le verso');
    };

    ouvrir.addEventListener('click', lancer);
    env.addEventListener('click', lancer);
    carte.addEventListener('click', (ev) => { ev.stopPropagation(); tourner(); });
    retourner.addEventListener('click', tourner);
    window.addEventListener('resize', () => { if (lance) { fp.classList.add('sans-transition'); placer(); requestAnimationFrame(() => fp.classList.remove('sans-transition')); } });
    if (calme) { fp.classList.add('sans-transition'); lancer(); }
  }
}
