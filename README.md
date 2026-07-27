# Portfolio — Kadja Jean-Fabien Yoctan Yédé

Site vitrine statique (HTML/CSS/JS vanilla), pensé pour GitHub Pages.

## Structure
- `index.html` — contenu et structure
- `style.css` — thème sombre (palette cyan/violet), typographies Sora / Inter / JetBrains Mono
- `script.js` — génère le graphe de nœuds animé dans le hero
- `assets/cv.pdf` — **à ajouter toi-même**, voir `assets/PLACE_CV_HERE.txt`

## Déployer sur GitHub Pages
1. Crée un repo GitHub (ex: `Yoctiiking/portfolio` ou `Yoctiiking.github.io` si tu veux un domaine racine `username.github.io`).
2. Ajoute ces fichiers à la racine du repo.
3. Ajoute ton vrai `cv.pdf` dans `assets/`.
4. Va dans Settings → Pages → Source, choisis la branche `main` et le dossier `/root`.
5. Ton site sera en ligne à `https://<ton-username>.github.io/<nom-du-repo>/` (ou directement `https://<ton-username>.github.io/` si tu as utilisé le nom spécial du repo).

## Personnaliser plus tard
- Ajouter un projet : duplique un `<article class="project-card">` dans `index.html`, dans la section `#projects`.
- Le projet "à venir" (`project-card--pending`) est à remplacer dès que le projet cross-platform est prêt.
