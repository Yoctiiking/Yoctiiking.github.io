# Portfolio — Kadja Jean-Fabien Yoctan Yédé

Site vitrine statique (HTML/CSS/JS vanilla), pensé pour GitHub Pages.

## Structure
- `index.html` — contenu et structure
- `style.css` — thèmes sombre et clair (palette du logo : noirs chauds, ivoire, or `#C9A227`), typographies Sora / Inter / JetBrains Mono
- `script.js` — génère le graphe de nœuds animé dans le hero
- `i18n.js` — traductions FR/EN (dictionnaire + bascule de langue + choix du CV)
- `assets/CV_YoctanYEDE_2026_FR.pdf` / `assets/CV_YoctanYEDE_2026_EN.pdf` — CV servis selon la langue active

## Déployer sur GitHub Pages
1. Crée un repo GitHub (ex: `Yoctiiking/portfolio` ou `Yoctiiking.github.io` si tu veux un domaine racine `username.github.io`).
2. Ajoute ces fichiers à la racine du repo.
3. Vérifie que tes deux CV sont bien dans `assets/` (noms référencés dans `i18n.js` et `index.html`).
4. Va dans Settings → Pages → Source, choisis la branche `main` et le dossier `/root`.
5. Ton site sera en ligne à `https://<ton-username>.github.io/<nom-du-repo>/` (ou directement `https://<ton-username>.github.io/` si tu as utilisé le nom spécial du repo).

## Personnaliser plus tard
- Ajouter un projet : duplique un `<article class="project-card">` dans `index.html`, dans la section `#projects`, puis ajoute sa description dans les deux langues de `i18n.js` (clé `projects.<nom>.desc`).
- Retirer la pastille « En cours » d'un projet livré : supprime le `<span class="project-status">` de sa carte.
- `project-card--pending` (carte en pointillés, sans lien) est conservé dans le CSS pour annoncer un futur projet.
