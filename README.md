# Site du mariage de Celia & Brian

Site statique (HTML, CSS, un peu de JavaScript), sans framework ni dépendance.
Maquettes : Figma « MAI-2028 », page « Site final ». Règles de grille : style guide, section 11.

## Contenu
- `index.html` : accueil (mobile, tablette, desktop dans un seul fichier)
- `infos.html` : infos pratiques (venir, dormir au Domaine, 10 adresses autour, tenue, enfants, dimanche)
- `faq.html` : questions et contacts (mariés, témoins)
- `je-reponds.html` : formulaire Tally intégré
- `merci.html` : page affichée après l'envoi du formulaire (redirection réglée dans Tally), avec `mariage-celia-brian.ics` pour l'agenda
- `404.html` : page introuvable (servie automatiquement par Netlify)
- `faire-part.html` : faire-part numérique, page non listée dans le menu, à envoyer par lien (`/faire-part`, version anglaise `/en/faire-part`). Écran de chargement, enveloppe qui s'ouvre, carte recto/verso, puis « Entrer » vers l'accueil. Aucune mention vin d'honneur / soirée. Styles dans `css/faire-part.css`, animation dans `js/faire-part.js`.
- `en/` : version anglaise des mêmes pages (+ `celia-brian-wedding.ics` et une 404 anglaise). Elle est générée à partir des pages FR : toute modification d'un texte FR doit être reportée dans la table de traduction puis la version anglaise régénérée. Le formulaire Tally reste en français (traductions Tally = offre Pro) : la page `en/je-reponds.html` affiche un lexique des questions. Après le formulaire, un invité venu de la version anglaise est renvoyé vers `en/merci.html`.
- Coordonnées des mariés et des témoins : boutons en attente (`data-todo`) dans `faq.html` et `merci.html`, à remplacer par des liens `tel:` / `mailto:`
- `js/site.js` : menu, bouton flottant, carte chargée au clic, messages des pages à venir
- `assets/` : images (WebP)
- `fonts/` : Funnel Display et Funnel Sans, hébergées sur le site
- `netlify.toml` : en-têtes de sécurité et cache
- `robots.txt` : pas d'indexation par les moteurs de recherche

## Mise en ligne
Netlify publie automatiquement chaque modification de la branche `main`.
Aucune commande de build : le dossier racine est publié tel quel.

## Sécurité
- Aucun script ni police chargés depuis un autre site.
- Google Maps ne se charge qu'au clic (pas de cookies Google avant).
- Domaine à garder en renouvellement automatique : il est imprimé sur les faire-part.
