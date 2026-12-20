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
    "nav.journey": "Parcours",
    "hero.available": "Freelance · Disponible pour un stage ou un CDI",
    "about.stat.years.value": "5 ans",
    "about.stat.years.label": "d'expérience en programmation",
    "about.stat.status.value": "Freelance",
    "about.stat.status.label": "statut actuel",
    "about.stat.open.value": "Stage & CDI",
    "about.stat.open.label": "ouvert aux opportunités",
    "journey.eyebrow": "Parcours",
    "journey.title": "Là où j'ai appris et travaillé.",
    "journey.work": "Expérience",
    "journey.edu": "Formation",
    "journey.now": "En cours",
    "journey.freelance.period": "Depuis 2025",
    "journey.freelance.role": "Développeur freelance",
    "journey.freelance.desc": "Conception et développement d'applications web et mobile, du backend à l'interface, pour des clients et des projets personnels.",
    "journey.twenifor.period": "Janvier – mars 2026",
    "journey.twenifor.role": "Stagiaire développeur",
    "journey.twenifor.t1": "Refonte du design de l'ensemble des e-mails",
    "journey.twenifor.t2": "Amélioration du front-end du marketplace",
    "journey.twenifor.t3": "Ajout de la bannière et de la gestion des cookies sur le site",
    "journey.twenifor.t4": "Notifications lors d'un changement d'état de livraison",
    "journey.degree.eng": "Ingénierie informatique",
    "journey.uottawa": "Université d'Ottawa",
    "journey.alma.degree": "Diplôme en techniques de l'informatique",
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
    "skills.frontend": "Front & mobile",
    "skills.data": "Données & cache",
    "skills.infra": "Infrastructure",
    "skills.ai": "IA & automatisation",
    "skills.aiTag1": "Intégration LLM",
    "skills.aiTag2": "Automatisation d'API tierces",

    "projects.eyebrow": "Projets",
    "projects.title": "Ce que j'ai construit.",
    "projects.insta.desc": "Outil personnel qui identifie les comptes Instagram suivis qui ne suivent pas en retour, avec désabonnement en un clic depuis l'interface. Le scraping passe par instagrapi, les résultats sont stockés dans SQLite, et un cache Redis évite de retélécharger les mêmes photos de profil à chaque visite.",
    "projects.link.code": "Code sur GitHub ↗",
    "projects.link.demo": "Démo en ligne ↗",
    "projects.link.web": "Code web ↗",
    "projects.link.mobile": "Code mobile ↗",
    "projects.status.wip": "En cours",
    "projects.score.diagram": "Voir l'architecture",
    "arch.title": "Architecture de 1erscore : une application mobile et une console web appellent une API Quarkus à neuf modules, appuyée sur PostgreSQL et Redis.",
    "arch.mobile": "App mobile · Flutter",
    "arch.mobile.role": "Fans & participants",
    "arch.web": "Console web · Angular (PWA)",
    "arch.web.role": "Organisateurs",
    "arch.api.sub": "REST · JWT · architecture hexagonale",
    "arch.layers": "chaque module : domain · app · adapters",
    "arch.pg.sub": "schéma versionné avec Liquibase",
    "a11y.top": "Retour en haut",
    "projects.score.desc": "Plateforme de gestion de tournois sportifs et de livescore pour les ligues et compétitions amateurs en Côte d'Ivoire, pensée pour remplacer le duo WhatsApp + Excel. Organisateurs, participants et fans s'appuient sur une API Quarkus en architecture hexagonale (PostgreSQL, Liquibase, Redis, JWT), une console de pilotage web en Angular (PWA) et une application mobile Flutter de scores en direct.",
    "projects.kashflo.desc": "Application de gestion de budget personnel sur le web et sur mobile : transactions, budgets, objectifs d'épargne, dépenses récurrentes et budgets partagés, avec statistiques, verrouillage par code PIN et export des données. Interface web bilingue FR/EN, authentification et données gérées par Firebase.",
    "projects.picder.desc": "Application mobile qui réinvente le tri de galerie photo : swipe à droite pour garder, à gauche pour supprimer. Albums, annulation, GIFs animés, statistiques d'espace libéré et monétisation freemium via AdMob, avec une version Pro (sans pub, tri des vidéos, synchronisation cloud) en préparation. Un back-office Next.js / Firebase accompagne l'application.",

    "contact.eyebrow": "Contact",
    "contact.title": "Discutons de votre prochain projet.",
    "contact.phone": "Téléphone",

    "footer.cv": "Télécharger le CV",
  },

  en: {
    "meta.title": "Yoctan Yédé — Fullstack Developer",
    "meta.description": "Portfolio of Kadja Jean-Fabien Yoctan Yédé, fullstack developer and AI enthusiast.",

    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "nav.journey": "Journey",
    "hero.available": "Freelance · Open to an internship or full-time role",
    "about.stat.years.value": "5 years",
    "about.stat.years.label": "of programming experience",
    "about.stat.status.value": "Freelance",
    "about.stat.status.label": "current status",
    "about.stat.open.value": "Internship or full‑time",
    "about.stat.open.label": "open to opportunities",
    "journey.eyebrow": "Journey",
    "journey.title": "Where I've learned and worked.",
    "journey.work": "Experience",
    "journey.edu": "Education",
    "journey.now": "Ongoing",
    "journey.freelance.period": "Since 2025",
    "journey.freelance.role": "Freelance developer",
    "journey.freelance.desc": "Designing and building web and mobile applications, from backend to interface, for clients and personal projects.",
    "journey.twenifor.period": "January – March 2026",
    "journey.twenifor.role": "Developer intern",
    "journey.twenifor.t1": "Redesigned all of the platform's emails",
    "journey.twenifor.t2": "Improved the marketplace front end",
    "journey.twenifor.t3": "Added the cookie banner and cookie consent handling to the site",
    "journey.twenifor.t4": "Built notifications triggered by delivery status changes",
    "journey.degree.eng": "Computer engineering",
    "journey.uottawa": "University of Ottawa",
    "journey.alma.degree": "Diploma in Computer Science Technology",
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
    "skills.frontend": "Frontend & mobile",
    "skills.data": "Data & cache",
    "skills.infra": "Infrastructure",
    "skills.ai": "AI & automation",
    "skills.aiTag1": "LLM integration",
    "skills.aiTag2": "Third-party API automation",

    "projects.eyebrow": "Projects",
    "projects.title": "What I've built.",
    "projects.insta.desc": "Personal tool that identifies followed Instagram accounts that don't follow back, with one-click unfollow from the interface. Scraping runs through instagrapi, results are stored in SQLite, and a Redis cache avoids re-downloading the same profile pictures on every visit.",
    "projects.link.code": "Code on GitHub ↗",
    "projects.link.demo": "Live demo ↗",
    "projects.link.web": "Web code ↗",
    "projects.link.mobile": "Mobile code ↗",
    "projects.status.wip": "In progress",
    "projects.score.diagram": "See the architecture",
    "arch.title": "1erscore architecture: a mobile app and a web console call a Quarkus API with nine modules, backed by PostgreSQL and Redis.",
    "arch.mobile": "Mobile app · Flutter",
    "arch.mobile.role": "Fans & participants",
    "arch.web": "Web console · Angular (PWA)",
    "arch.web.role": "Organizers",
    "arch.api.sub": "REST · JWT · hexagonal architecture",
    "arch.layers": "each module: domain · app · adapters",
    "arch.pg.sub": "schema versioned with Liquibase",
    "a11y.top": "Back to top",
    "projects.score.desc": "Sports tournament management and livescore platform for amateur leagues and competitions in Côte d'Ivoire, built to replace the WhatsApp + Excel routine. Organizers, participants and fans are served by a Quarkus API with a hexagonal architecture (PostgreSQL, Liquibase, Redis, JWT), an Angular web control console (PWA) and a Flutter mobile app for live scores.",
    "projects.kashflo.desc": "Personal budgeting app on web and mobile: transactions, budgets, savings goals, recurring expenses and shared budgets, with statistics, PIN lock and data export. Bilingual FR/EN web interface, with authentication and data handled by Firebase.",
    "projects.picder.desc": "Mobile app that reinvents photo gallery cleanup: swipe right to keep, left to delete. Albums, undo, animated GIFs, freed-space statistics and freemium monetization through AdMob, with a Pro version (ad-free, video sorting, cloud sync) in the works. A Next.js / Firebase back office supports the app.",

    "contact.eyebrow": "Contact",
    "contact.title": "Let's talk about your next project.",
    "contact.phone": "Phone",

    "footer.cv": "Download CV",
  },
};

const CV_PATHS = {
  fr: "assets/CV_YoctanYEDE_2026_FR.pdf",
  en: "assets/CV_YoctanYEDE_2026_EN.pdf",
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
