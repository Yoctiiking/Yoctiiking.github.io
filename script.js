// ---------------------------------------------------------------
// Hero signature: a small network graph, nodes labeled with the
// stack, connected by lines that occasionally pulse — a visual
// metaphor for "fullstack + AI" (systems of connected parts).
// ---------------------------------------------------------------

const NODE_LABELS = [
  "Python", "FastAPI", "Docker", "JS", "SQL",
  "Redis", "Git", "LLM", "REST", "SQLite"
];

// Fixed, hand-placed layout (not random) so the graph reads as a
// deliberate diagram rather than scattered noise.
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

function buildGraph() {
  const svg = document.getElementById("node-graph");
  if (!svg) return;

  const ns = "http://www.w3.org/2000/svg";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // edges first, so nodes render on top
  EDGES.forEach(([a, b]) => {
    const n1 = NODES[a], n2 = NODES[b];
    const line = document.createElementNS(ns, "line");
    line.setAttribute("x1", n1.x);
    line.setAttribute("y1", n1.y);
    line.setAttribute("x2", n2.x);
    line.setAttribute("y2", n2.y);
    line.setAttribute("stroke", "rgba(94, 234, 212, 0.18)");
    line.setAttribute("stroke-width", "1");
    svg.appendChild(line);
  });

  NODES.forEach((n, i) => {
    const dot = document.createElementNS(ns, "circle");
    dot.setAttribute("cx", n.x);
    dot.setAttribute("cy", n.y);
    dot.setAttribute("r", "3.5");
    dot.setAttribute("fill", i % 3 === 0 ? "#A78BFA" : "#5EEAD4");
    dot.setAttribute("opacity", "0.85");
    svg.appendChild(dot);

    const label = document.createElementNS(ns, "text");
    label.setAttribute("x", n.x + 8);
    label.setAttribute("y", n.y - 8);
    label.setAttribute("fill", "rgba(231, 236, 246, 0.35)");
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
  });
}

document.addEventListener("DOMContentLoaded", buildGraph);
