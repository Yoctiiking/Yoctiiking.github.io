// ---------------------------------------------------------------
// Internationalisation FR/EN — traduction du DOM côté client,
// sans rechargement de page. La langue choisie est mémorisée dans
// localStorage ; à défaut, on se cale sur la langue du navigateur.
// ---------------------------------------------------------------

const TRANSLATIONS = {
  fr: {
    "meta.title": "Yoctan Yédé — Développeur Fullstack",
    "meta.description": "Portfolio de Kadja Jean-Fabien Yoctan Yédé, développeur fullstack et passionné d'intelligence artificielle.",

    "nav.about": "À propos",
    "nav.skills": "Compétences",
    "nav.projects": "Projets",
    "nav.contact": "Contact",
    "nav.cv": "CV ↓",

    "hero.eyebrow": "// développeur fullstack — passionné d'IA",
    "hero.tagline": "Je construis des systèmes qui relient un backend, une base de données, un conteneur et — de plus en plus souvent — un modèle de langage.",
    "hero.btnPrimary": "Voir mes projets",
    "hero.btnGhost": "Me contacter",

    "about.eyebrow": "À propos",
    "about.title": "Traduire un besoin en système qui tourne.",
    "about.p1": "Je suis développeur fullstack, à l'aise aussi bien sur des interfaces web que sur des architectures backend conteneurisées. Ce qui m'intéresse rarement s'arrête à « faire fonctionner le code » — je cherche à comprendre comment chaque brique communique avec les autres : une API avec sa base de données, un service avec son cache, un conteneur avec son voisin.",
    "about.p2": "Je travaille sur des projets personnels autant qu'avec des clients, en jouant le rôle d'intermédiaire technique : écouter un besoin exprimé en langage courant, et le traduire en architecture concrète. En ce moment, l'intelligence artificielle occupe une place grandissante dans ma façon de concevoir des outils — pas comme un gadget à ajouter, mais comme une brique de plus dans le système.",

    "skills.eyebrow": "Compétences",
    "skills.title": "La pile, de bas en haut.",
    "skills.languages": "Langages",
    "skills.data": "Données & cache",
    "skills.infra": "Infrastructure",
    "skills.ai": "IA & automatisation",
    "skills.aiTag1": "Intégration LLM",
    "skills.aiTag2": "Automatisation d'API tierces",

    "projects.eyebrow": "Projets",
    "projects.title": "Ce que j'ai construit.",
    "projects.insta.desc": "Outil personnel qui identifie les comptes Instagram suivis qui ne suivent pas en retour, avec désabonnement en un clic depuis l'interface. Le scraping passe par instagrapi, les résultats sont stockés dans SQLite, et un cache Redis évite de retélécharger les mêmes photos de profil à chaque visite.",
    "projects.insta.link": "Code sur GitHub ↗",
    "projects.pending.title": "Projet cross-platform — à venir",
    "projects.pending.desc": "Une application web et mobile avec synchronisation en temps réel et fonctionnement hors-ligne, actuellement en phase de conception. Cette section sera mise à jour dès le premier déploiement.",

    "contact.eyebrow": "Contact",
    "contact.title": "Discutons de votre prochain projet.",

    "footer.cv": "Télécharger le CV",
  },

  en: {
    "meta.title": "Yoctan Yédé — Fullstack Developer",
    "meta.description": "Portfolio of Kadja Jean-Fabien Yoctan Yédé, fullstack developer and AI enthusiast.",

    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "nav.cv": "Resume ↓",

    "hero.eyebrow": "// fullstack developer — AI enthusiast",
    "hero.tagline": "I build systems that connect a backend, a database, a container and — increasingly — a language model.",
    "hero.btnPrimary": "View my projects",
    "hero.btnGhost": "Get in touch",

    "about.eyebrow": "About",
    "about.title": "Turning a need into a system that runs.",
    "about.p1": "I'm a fullstack developer, equally comfortable on web interfaces and containerized backend architectures. What interests me rarely stops at \"making the code work\" — I try to understand how each piece talks to the others: an API with its database, a service with its cache, a container with its neighbor.",
    "about.p2": "I work on personal projects as much as with clients, acting as a technical go-between: listening to a need expressed in plain language, and translating it into a concrete architecture. Right now, artificial intelligence is taking up a growing place in how I design tools — not as a bolt-on gadget, but as one more building block in the system.",

    "skills.eyebrow": "Skills",
    "skills.title": "The stack, bottom to top.",
    "skills.languages": "Languages",
    "skills.data": "Data & cache",
    "skills.infra": "Infrastructure",
    "skills.ai": "AI & automation",
    "skills.aiTag1": "LLM integration",
    "skills.aiTag2": "Third-party API automation",

    "projects.eyebrow": "Projects",
    "projects.title": "What I've built.",
    "projects.insta.desc": "Personal tool that identifies followed Instagram accounts that don't follow back, with one-click unfollow from the interface. Scraping runs through instagrapi, results are stored in SQLite, and a Redis cache avoids re-downloading the same profile pictures on every visit.",
    "projects.insta.link": "Code on GitHub ↗",
    "projects.pending.title": "Cross-platform project — coming soon",
    "projects.pending.desc": "A web and mobile app with real-time sync and offline support, currently in the design phase. This section will be updated as soon as it first ships.",

    "contact.eyebrow": "Contact",
    "contact.title": "Let's talk about your next project.",

    "footer.cv": "Download CV",
  },
};

const CV_PATHS = {
  fr: "assets/cv-fr.pdf",
  en: "assets/cv-en.pdf",
};

const SUPPORTED_LANGS = Object.keys(TRANSLATIONS);
const STORAGE_KEY = "lang";

function detectInitialLang() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved && SUPPORTED_LANGS.includes(saved)) return saved;

  const browserLang = (navigator.language || "fr").slice(0, 2);
  return SUPPORTED_LANGS.includes(browserLang) ? browserLang : "fr";
}

function applyLang(lang) {
  const dict = TRANSLATIONS[lang];
  if (!dict) return;

  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] === undefined) return;
    el.textContent = dict[key];
  });

  const metaDescription = document.getElementById("meta-description");
  if (metaDescription) metaDescription.setAttribute("content", dict["meta.description"]);

  document.querySelectorAll(".cv-link").forEach((el) => {
    el.setAttribute("href", CV_PATHS[lang]);
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.lang === lang);
  });

  localStorage.setItem(STORAGE_KEY, lang);
}

document.addEventListener("DOMContentLoaded", () => {
  applyLang(detectInitialLang());

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang));
  });
});
