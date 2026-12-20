// ---------------------------------------------------------------
// Hero signature: a small network graph, nodes labeled with the
// stack, connected by lines — a visual metaphor for "fullstack + AI"
// (systems of connected parts). Nodes idle-float slowly around their
// base position, and flee the cursor only when it gets within a few
// pixels of them, springing back once it moves away.
// ---------------------------------------------------------------

const NODE_LABELS = [
  "Python", "FastAPI", "Docker", "JS", "SQL",
  "Redis", "Git", "LLM", "REST", "SQLite"
];

// Fixed, hand-placed layout (not random) so the graph reads as a
// deliberate diagram rather than scattered noise. This stays the
// "home" position each node drifts around and springs back to.
const NODES = [
  { x: 90,  y: 90,  label: "Python" },
  { x: 260, y: 60,  label: "FastAPI" },
  { x: 430, y: 120, label: "Docker" },
  { x: 620, y: 80,  label: "JS" },
  { x: 730, y: 220, label: "REST" },
  { x: 120, y: 260, label: "SQL" },
  { x: 340, y: 300, label: "Redis" },
  { x: 540, y: 320, label: "LLM" },
  { x: 200, y: 440, label: "Git" },
  { x: 460, y: 470, label: "SQLite" },
  { x: 660, y: 440, label: "Docker" },
  { x: 80,  y: 540, label: "REST" },
];

const EDGES = [
  [0,1], [1,2], [2,3], [3,4], [1,6], [2,6],
  [0,5], [5,6], [6,7], [4,7], [5,8], [6,9],
  [7,10], [8,9], [9,10], [8,11], [9,11]
];

// Physics tuning, in SVG viewBox units (0..800 x 0..600).
// REPEL_RADIUS is kept tight so nodes only react once the cursor is
// nearly touching them, not from across the hero.
const REPEL_RADIUS = 26;
const REPEL_STRENGTH = 34;
const SPRING_K = 0.03;
const DAMPING = 0.9;
const IDLE_AMPLITUDE = 7;
const IDLE_SPEED = 0.00045;

function buildGraph() {
  const svg = document.getElementById("node-graph");
  if (!svg) return;

  const ns = "http://www.w3.org/2000/svg";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const lineEls = EDGES.map(([a, b]) => {
    const n1 = NODES[a], n2 = NODES[b];
    const line = document.createElementNS(ns, "line");
    line.setAttribute("x1", n1.x);
    line.setAttribute("y1", n1.y);
    line.setAttribute("x2", n2.x);
    line.setAttribute("y2", n2.y);
    line.setAttribute("class", "g-edge");
    svg.appendChild(line);
    return { el: line, a, b };
  });

  const nodes = NODES.map((n, i) => {
    const dot = document.createElementNS(ns, "circle");
    dot.setAttribute("cx", n.x);
    dot.setAttribute("cy", n.y);
    dot.setAttribute("r", "3.5");
    dot.setAttribute("class", i % 3 === 0 ? "g-dot g-dot--b" : "g-dot g-dot--a");
    dot.setAttribute("opacity", "0.85");
    svg.appendChild(dot);

    const label = document.createElementNS(ns, "text");
    label.setAttribute("x", n.x + 8);
    label.setAttribute("y", n.y - 8);
    label.setAttribute("class", "g-label");
    label.setAttribute("font-family", "JetBrains Mono, monospace");
    label.setAttribute("font-size", "10");
    label.textContent = n.label;
    svg.appendChild(label);

    if (!reduceMotion) {
      dot.animate(
        [
          { opacity: 0.85, r: 3.5 },
          { opacity: 1, r: 4.5 },
          { opacity: 0.85, r: 3.5 },
        ],
        {
          duration: 3200 + (i % 5) * 400,
          iterations: Infinity,
          delay: i * 220,
        }
      );
    }

    return {
      circle: dot,
      label,
      bx: n.x,
      by: n.y,
      x: n.x,
      y: n.y,
      vx: 0,
      vy: 0,
      phase: Math.random() * Math.PI * 2,
    };
  });

  if (reduceMotion) return;

  // Cursor position in SVG viewBox space, null when unknown/far away
  let pointer = null;

  function updatePointer(clientX, clientY) {
    const pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const ctm = svg.getScreenCTM();
    if (!ctm) return;
    pointer = pt.matrixTransform(ctm.inverse());
  }

  window.addEventListener("pointermove", (e) => updatePointer(e.clientX, e.clientY));
  window.addEventListener("pointerleave", () => { pointer = null; });

  function tick(time) {
    nodes.forEach((node) => {
      // Idle floating target: a slow orbit around the home position
      const idleX = node.bx + Math.cos(time * IDLE_SPEED + node.phase) * IDLE_AMPLITUDE;
      const idleY = node.by + Math.sin(time * IDLE_SPEED * 1.3 + node.phase) * IDLE_AMPLITUDE;

      let ax = (idleX - node.x) * SPRING_K;
      let ay = (idleY - node.y) * SPRING_K;

      if (pointer) {
        const dx = node.x - pointer.x;
        const dy = node.y - pointer.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 0.001;
        if (dist < REPEL_RADIUS) {
          const force = (1 - dist / REPEL_RADIUS) * REPEL_STRENGTH;
          ax += (dx / dist) * force;
          ay += (dy / dist) * force;
        }
      }

      node.vx = (node.vx + ax) * DAMPING;
      node.vy = (node.vy + ay) * DAMPING;
      node.x += node.vx;
      node.y += node.vy;

      node.circle.setAttribute("cx", node.x);
      node.circle.setAttribute("cy", node.y);
      node.label.setAttribute("x", node.x + 8);
      node.label.setAttribute("y", node.y - 8);
    });

    lineEls.forEach(({ el, a, b }) => {
      el.setAttribute("x1", nodes[a].x);
      el.setAttribute("y1", nodes[a].y);
      el.setAttribute("x2", nodes[b].x);
      el.setAttribute("y2", nodes[b].y);
    });

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

document.addEventListener("DOMContentLoaded", buildGraph);

// ---------------------------------------------------------------
// Menu mobile : le burger ouvre/ferme le panneau de liens (<= 720px).
// ---------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector(".nav");
  const toggle = document.querySelector(".nav-toggle");
  if (!nav || !toggle) return;

  function setOpen(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  }

  toggle.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));

  // Choisir une section referme le menu
  nav.querySelectorAll(".nav-links a").forEach((a) =>
    a.addEventListener("click", () => setOpen(false))
  );

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });

  // Repasser en affichage large ne doit pas laisser le menu "ouvert"
  window.matchMedia("(min-width: 721px)").addEventListener("change", (e) => {
    if (e.matches) setOpen(false);
  });
});

// ---------------------------------------------------------------
// Thème clair / sombre. Le thème initial est posé par le <script>
// du <head> (avant l'affichage) ; ici on gère seulement le bouton.
// ---------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const toggle = document.querySelector(".theme-toggle");
  const metaColor = document.getElementById("meta-theme-color");
  const BAR_COLORS = { dark: "#0F0F0F", light: "#F7F5F0" };

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (metaColor) metaColor.setAttribute("content", BAR_COLORS[theme]);
  }
  applyTheme(root.getAttribute("data-theme") === "light" ? "light" : "dark");

  if (toggle) {
    toggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      applyTheme(next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }
});

// ---------------------------------------------------------------
// Navigation : surligne le lien de la section actuellement lue.
// ---------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  const links = new Map(
    [...document.querySelectorAll(".nav-links a[href^='#']")].map((a) => [a.getAttribute("href").slice(1), a])
  );
  const sections = [...document.querySelectorAll("section[id]")];
  if (!links.size || !("IntersectionObserver" in window)) return;

  function setActive(id) {
    links.forEach((a, key) => {
      const on = key === id;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  }

  // Une section est "lue" quand elle traverse une fine bande au milieu de l'écran
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );
  sections.forEach((s) => observer.observe(s));
});

// ---------------------------------------------------------------
// Bouton "retour en haut" : visible après un peu de défilement.
// ---------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("to-top");
  if (!btn) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const update = () => btn.classList.toggle("is-visible", window.scrollY > 700);
  window.addEventListener("scroll", update, { passive: true });
  update();

  btn.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })
  );
});
