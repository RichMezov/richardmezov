const lang = document.documentElement.lang === "pt" ? "pt" : "en";
const words = {
  en: { web: "Website", game: "Game", design: "Design", close: "Close", open: "Open project", image: "Image" },
  pt: { web: "Site", game: "Jogo", design: "Design", close: "Fechar", open: "Abrir projeto", image: "Imagem" }
}[lang];

// Mobile menu
const menu = document.querySelector(".menu");
const nav = document.querySelector("#nav");
function setMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
}
menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });

// Blue / black and white theme, remembered on this device
const look = document.querySelector(".look");
const root = document.documentElement;
look.setAttribute("aria-pressed", root.dataset.look === "bw");
look.addEventListener("click", () => {
  const bw = root.dataset.look !== "bw";
  if (bw) root.dataset.look = "bw"; else delete root.dataset.look;
  look.setAttribute("aria-pressed", bw);
  try { localStorage.setItem("look", bw ? "bw" : "blue"); } catch (e) {}
});

// Project cards
const grid = document.querySelector("#grid");
PROJECTS.forEach((p) => {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "card";
  card.dataset.type = p.type;
  card.innerHTML = `
    <img src="images/${p.images[0]}" alt="" loading="lazy" width="1400" height="788">
    <span class="card-text">
      <span class="card-title">${p[lang].title}</span>
      <span class="card-meta">${words[p.type]} · ${p.year}</span>
    </span>`;
  card.addEventListener("click", () => showProject(p));
  grid.append(card);
});

// Filters
const filters = document.querySelectorAll("[data-filter]");
filters.forEach((btn) => btn.addEventListener("click", () => {
  filters.forEach((b) => b.setAttribute("aria-pressed", b === btn));
  grid.querySelectorAll(".card").forEach((c) => {
    c.hidden = btn.dataset.filter !== "all" && c.dataset.type !== btn.dataset.filter;
  });
}));

// Project details
const detail = document.querySelector("#detail");
function showProject(p) {
  const t = p[lang];
  const thumbs = p.images.length < 2 ? "" : `<div class="thumbs">${p.images.map((src, i) =>
    `<button type="button" data-src="images/${src}" aria-label="${words.image} ${i + 1}" aria-pressed="${i === 0}"><img src="images/${src}" alt=""></button>`).join("")}</div>`;
  detail.innerHTML = `
    <button type="button" class="close">${words.close}</button>
    <img class="big" src="images/${p.images[0]}" alt="${t.title}">
    ${thumbs}
    <div class="detail-text">
      <h2 id="d-title">${t.title}</h2>
      <p class="card-meta">${words[p.type]} · ${p.year}</p>
      <p>${t.text}</p>
      <p class="tools">${p.tools.join(" · ")}</p>
      ${p.link ? `<p><a class="btn" href="${p.link}" target="_blank" rel="noopener">${words.open}</a></p>` : ""}
    </div>`;
  detail.showModal();
  detail.scrollTop = 0;
}
detail.addEventListener("click", (e) => {
  if (e.target === detail || e.target.closest(".close")) return detail.close();
  const thumb = e.target.closest("[data-src]");
  if (!thumb) return;
  detail.querySelector(".big").src = thumb.dataset.src;
  detail.querySelectorAll("[data-src]").forEach((b) => b.setAttribute("aria-pressed", b === thumb));
});
