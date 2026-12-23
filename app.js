"use strict";

const $ = (id) => document.getElementById(id);
const lire = (cle) => { try { return JSON.parse(localStorage.getItem(cle)); } catch { return null; } };
const ecrire = (cle, v) => { try { localStorage.setItem(cle, JSON.stringify(v)); } catch {} };
const simplifier = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/* ---------- Liens ---------- */

// Liste à plat, une seule fois par adresse, pour la recherche et les favoris.
const TOUS = [];
for (const espace of ESPACES)
  for (const groupe of espace.groupes)
    for (const lien of groupe.liens) {
      const hote = new URL(lien.url).hostname;
      if (!lien.note && (hote.endsWith(".lan") || hote.startsWith("192.168."))) lien.note = "réseau interne";
      lien.espace = espace;
      const cle = simplifier([lien.nom, lien.note, groupe.titre, espace.nom].filter(Boolean).join(" "));
      const double = TOUS.find((l) => l.url === lien.url);
      if (double) double.cle += " " + cle;
      else TOUS.push(Object.assign(lien, { cle }));
    }

let favoris = lire("favoris");
// Adresse de l'ENT changée : garde le favori déjà enregistré.
if (Array.isArray(favoris))
  favoris = favoris.map((u) => (u.startsWith("https://sts.viacesi.fr/") ? "https://ent.cesi.fr/identification/wayf" : u));
if (!Array.isArray(favoris))
  favoris = FAVORIS_DE_DEPART.map((nom) => TOUS.find((l) => l.nom === nom)?.url).filter(Boolean);

function creer(balise, classe, texte) {
  const el = document.createElement(balise);
  if (classe) el.className = classe;
  if (texte) el.textContent = texte;
  return el;
}

// Pictogramme sombre sur les couleurs claires (Snapchat, Banque Postale…).
function estClaire(hex) {
  const [r, v, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * v + 0.0722 * b > 0.36;
}

const COULEUR_ESPACE = { perso: "#b03a57", leroy: "#1d5c9e", cesi: "#f2b705" };

function pastille(lien) {
  const p = creer("span", "pastille");
  const c = lien.couleur || COULEUR_ESPACE[lien.espace?.id] || "#4a6076";
  p.style.setProperty("--c", c);
  if (estClaire(c)) p.style.setProperty("--g", "#13263a");
  const i = creer("i", lien.icone || "fa-solid fa-link");
  i.setAttribute("aria-hidden", "true");
  p.append(i);
  return p;
}

function ancre(lien, classe) {
  const a = creer("a", classe);
  a.href = lien.url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.append(pastille(lien));
  return a;
}

function ligne(lien) {
  const li = creer("li");
  const a = ancre(lien, "lien");
  const textes = creer("span", "textes", lien.nom);
  if (lien.note) textes.append(creer("small", "", lien.note));
  a.append(textes);
  li.append(a);
  if (!lien.sansEtoile) {
    const b = creer("button", "etoile");
    b.type = "button";
    b.dataset.url = lien.url;
    b.dataset.nom = lien.nom;
    b.append(creer("i"));
    li.append(b);
    reglerEtoile(b);
  }
  return li;
}

function reglerEtoile(b) {
  const oui = favoris.includes(b.dataset.url);
  b.setAttribute("aria-pressed", oui);
  b.setAttribute("aria-label", `${b.dataset.nom} en favori`);
  b.title = oui ? "Retirer des favoris" : "Ajouter aux favoris";
  b.firstChild.className = (oui ? "fa-solid" : "fa-regular") + " fa-star";
}

function afficherFavoris() {
  const ul = $("favoris");
  ul.replaceChildren(
    ...favoris.map((url) => TOUS.find((l) => l.url === url)).filter(Boolean).map((lien) => {
      const li = creer("li");
      const a = ancre(lien);
      a.append(creer("span", "", lien.nom));
      li.append(a);
      return li;
    })
  );
  if (!ul.children.length)
    ul.append(creer("li", "favoris-vide", "Clique sur l'étoile d'un lien pour le mettre ici."));
}

document.addEventListener("click", (e) => {
  const b = e.target.closest(".etoile");
  if (!b) return;
  const url = b.dataset.url;
  favoris = favoris.includes(url) ? favoris.filter((u) => u !== url) : [...favoris, url];
  ecrire("favoris", favoris);
  afficherFavoris();
  document.querySelectorAll(".etoile").forEach(reglerEtoile);
});

/* ---------- Espaces (Perso, Leroy, CESI) ---------- */

$("espaces").append(
  ...ESPACES.map((e) => {
    const a = creer("a", "", e.nom);
    a.href = "#" + e.id;
    return a;
  })
);

function afficherEspace() {
  const espace = ESPACES.find((e) => e.id === location.hash.slice(1)) || ESPACES[0];
  document.body.dataset.espace = espace.id;
  for (const a of $("espaces").children) {
    if (a.hash === "#" + espace.id) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  }
  $("groupes").replaceChildren(
    ...espace.groupes.map((g) => {
      const s = creer("section", "groupe");
      const ul = creer("ul", "liste");
      ul.append(...g.liens.map((l) => ligne(Object.assign(l, { espace }))));
      s.append(creer("h2", "", g.titre), ul);
      return s;
    })
  );
  $("agenda").hidden = espace.id !== "perso";
  if (espace.id === "perso") chargerAgenda();
}
addEventListener("hashchange", () => { $("champ").value = ""; chercher(); afficherEspace(); });

/* ---------- Recherche ---------- */

let choix = 0;

function chercher() {
  const saisie = $("champ").value.trim();
  $("resultats").hidden = !saisie;
  $("tableau").hidden = !!saisie;
  if (!saisie) return;
  const mots = simplifier(saisie).split(/\s+/);
  const trouves = TOUS.filter((l) => mots.every((m) => l.cle.includes(m)));
  const rang = (l) => (simplifier(l.nom).startsWith(mots[0]) ? 0 : simplifier(l.nom).includes(mots[0]) ? 1 : 2);
  trouves.sort((a, b) => rang(a) - rang(b));
  const google = {
    nom: `Chercher « ${saisie} » sur Google`,
    url: "https://www.google.com/search?q=" + encodeURIComponent(saisie),
    icone: "fa-brands fa-google",
    couleur: "#3a66d6",
    sansEtoile: true,
  };
  $("liste-resultats").replaceChildren(...[...trouves.slice(0, 12), google].map(ligne));
  choisir(0);
}

function choisir(n) {
  const lis = [...$("liste-resultats").children];
  choix = (n + lis.length) % lis.length;
  lis.forEach((li, i) => li.classList.toggle("choisi", i === choix));
  lis[choix].scrollIntoView({ block: "nearest" });
}

$("champ").addEventListener("input", chercher);
$("champ").addEventListener("keydown", (e) => {
  if (e.key === "Escape") { $("champ").value = ""; chercher(); }
  else if ($("resultats").hidden) return;
  else if (e.key === "ArrowDown") { e.preventDefault(); choisir(choix + 1); }
  else if (e.key === "ArrowUp") { e.preventDefault(); choisir(choix - 1); }
});
$("recherche").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!$("resultats").hidden) $("liste-resultats").children[choix].querySelector("a").click();
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey || e.target.closest("input")) return;
  e.preventDefault();
  $("champ").focus();
  $("champ").select();
});

/* ---------- Thème ---------- */

function reglerTheme() {
  const sombre = document.documentElement.dataset.theme === "sombre";
  $("theme").firstElementChild.className = "fa-solid " + (sombre ? "fa-sun" : "fa-moon");
  $("theme").title = sombre ? "Passer en clair" : "Passer en sombre";
  $("theme").setAttribute("aria-label", $("theme").title);
}
$("theme").addEventListener("click", () => {
  const t = document.documentElement.dataset.theme === "sombre" ? "clair" : "sombre";
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem("theme", t); } catch {}
  reglerTheme();
});

/* ---------- Agenda ---------- */

function chargerAgenda() {
  const cadre = $("agenda-cadre");
  if (cadre.firstChild) return;
  const f = creer("iframe");
  f.title = "Agenda Google";
  f.loading = "lazy";
  f.src =
    "https://calendar.google.com/calendar/embed?height=600&wkst=2&ctz=Europe%2FParis&hl=fr&showPrint=0&showTz=0&showTitle=0" +
    `&mode=${innerWidth < 720 ? "AGENDA" : "WEEK"}` +
    "&src=cmVtaXJvZHJpZ3VlejBAZ21haWwuY29t&src=YTUzYjgwNmNiZTc3YjNlYzJmMzQxNzA4MmE4MzBmNjhiYWM1ZjA5ZWMzNGJhMmE1MzY0NmI0N2VhZjNmZTM2M0Bncm91cC5jYWxlbmRhci5nb29nbGUuY29t&src=ZnIuZnJlbmNoI2hvbGlkYXlAZ3JvdXAudi5jYWxlbmRhci5nb29nbGUuY29t&color=%239e69af&color=%23f4511e&color=%237986cb";
  cadre.append(f);
}

/* ---------- Ciel du jour ---------- */

const TEMPS = {
  0: "ciel dégagé", 1: "ciel plutôt dégagé", 2: "quelques nuages", 3: "ciel couvert",
  45: "brouillard", 48: "brouillard givrant",
  51: "bruine légère", 53: "bruine", 55: "forte bruine", 56: "bruine verglaçante", 57: "bruine verglaçante",
  61: "pluie faible", 63: "pluie", 65: "forte pluie", 66: "pluie verglaçante", 67: "pluie verglaçante",
  71: "neige faible", 73: "neige", 75: "fortes chutes de neige", 77: "neige en grains",
  80: "averses", 81: "averses", 82: "fortes averses", 85: "averses de neige", 86: "averses de neige",
  95: "orage", 96: "orage de grêle", 99: "orage de grêle",
};

let meteo = null;

// Lever et coucher du soleil en heures locales (formule de la NOAA simplifiée).
function soleil(date) {
  const rad = Math.PI / 180;
  const jour = Math.round((Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) - Date.UTC(date.getFullYear(), 0, 0)) / 864e5);
  const g = ((2 * Math.PI) / 365) * (jour - 0.5);
  const equation = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const decl = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const lat = LIEU.latitude * rad;
  const angle = Math.acos(Math.cos(90.833 * rad) / (Math.cos(lat) * Math.cos(decl)) - Math.tan(lat) * Math.tan(decl)) / rad;
  const midi = 720 - 4 * LIEU.longitude - equation - date.getTimezoneOffset();
  return { lever: (midi - 4 * angle) / 60, coucher: (midi + 4 * angle) / 60 };
}

const enHeure = (h) => {
  const m = Math.round(h * 60);
  return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
};

function dessinerCiel() {
  const svg = $("ciel-dessin");
  const L = svg.clientWidth, H = svg.clientHeight;
  if (!L) return;
  const date = new Date();
  const maintenant = date.getHours() + date.getMinutes() / 60;
  const { lever, coucher } = soleil(date);
  const x = (h) => (h / 24) * L;
  const bas = H - 62; // place pour les heures et la barre de recherche

  const couleurs = [
    [0, "#101f33"], [lever - 2.2, "#182b48"], [lever - 1.1, "#3d3f70"], [lever - 0.3, "#7d4a74"], [lever + 0.4, "#a8546c"],
    [lever + 1.2, "#7f6489"], [lever + 2.2, "#4a6f9f"], [lever + 3.2, "#2f6d9f"], [(lever + coucher) / 2, "#27699f"], [coucher - 2.8, "#2f6d9f"],
    [coucher - 1.8, "#526d9b"], [coucher - 0.9, "#8a6284"], [coucher - 0.1, "#ae545f"], [coucher + 0.7, "#7f466f"], [coucher + 1.5, "#40406f"],
    [coucher + 2.6, "#182b48"], [24, "#101f33"],
  ];
  let s =
    `<defs><linearGradient id="g">${couleurs.map(([h, c]) => `<stop offset="${(h / 24).toFixed(4)}" stop-color="${c}"/>`).join("")}</linearGradient>` +
    `<linearGradient id="v" x2="0" y2="1"><stop stop-color="#0f1f35" stop-opacity=".62"/><stop offset=".75" stop-color="#0f1f35" stop-opacity=".12"/></linearGradient></defs>` +
    `<rect width="${L}" height="${H}" fill="url(#g)"/><rect width="${L}" height="${H}" fill="url(#v)"/>` +
    `<rect width="${x(maintenant)}" height="${H}" fill="#0a1626" opacity=".22"/>`;

  let yMaintenant = bas - 26, monte = false;
  if (meteo) {
    const t = meteo.hourly.temperature_2m.slice(0, 25);
    const p = meteo.hourly.precipitation_probability.slice(0, 24);
    const min = Math.min(...t), max = Math.max(...t);
    const y = (v) => bas - 14 - ((v - min) / Math.max(max - min, 4)) * 46;
    p.forEach((v, h) => {
      if (v >= 15) s += `<rect x="${x(h) + 1}" y="${bas - v * 0.42}" width="${x(1) - 2}" height="${v * 0.42}" fill="#fff" opacity=".2"/>`;
    });
    const pts = t.map((v, h) => [x(h), y(v)]);
    let d = `M${pts[0]}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const [a, b, c, e] = [pts[i - 1] || pts[i], pts[i], pts[i + 1], pts[i + 2] || pts[i + 1]];
      d += `C${b[0] + (c[0] - a[0]) / 6},${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6},${c[1] - (e[1] - b[1]) / 6} ${c}`;
    }
    s += `<path d="${d}" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>`;
    const h = Math.floor(maintenant);
    yMaintenant = y(t[h] + (t[h + 1] - t[h]) * (maintenant - h));
    monte = t[h + 1] > t[h];
  }

  s += `<line x1="0" x2="${L}" y1="${bas}" y2="${bas}" stroke="#fff" opacity=".35"/>`;
  const repere = (h, texte) => `<line x1="${x(h)}" x2="${x(h)}" y1="${bas}" y2="${bas + 6}" stroke="#fff"/><text x="${x(h)}" y="${bas + 21}" text-anchor="middle">${texte}</text>`;
  s += repere(lever, enHeure(lever)) + repere(12, "midi") + repere(coucher, enHeure(coucher));

  const xm = x(maintenant);
  s += `<line x1="${xm}" x2="${xm}" y1="${yMaintenant}" y2="${bas}" stroke="#fff" stroke-width="2"/><circle cx="${xm}" cy="${yMaintenant}" r="7" fill="#fff"/>`;
  if (meteo) {
    const aGauche = xm > L - 60 || (monte && xm > 60);
    s += `<text class="temperature" x="${xm + (aGauche ? -13 : 13)}" y="${yMaintenant - 9}" text-anchor="${aGauche ? "end" : "start"}">${Math.round(meteo.current.temperature_2m)}°</text>`;
  }
  svg.innerHTML = s;
}

// Survol ou doigt posé : le détail de l'heure.
$("ciel").addEventListener("pointermove", (e) => {
  if (!meteo || e.target.closest("button")) { $("lecture").hidden = true; return; }
  const L = $("ciel").clientWidth;
  const h = Math.min(23, Math.max(0, Math.floor((e.clientX / L) * 24)));
  const pluie = meteo.hourly.precipitation_probability[h];
  $("lecture").textContent = `${h} h : ${Math.round(meteo.hourly.temperature_2m[h])}°` + (pluie ? `, pluie ${pluie} %` : "");
  $("lecture").hidden = false;
  const demi = $("lecture").offsetWidth / 2 + 8;
  $("lecture").style.left = Math.min(L - demi, Math.max(demi, ((h + 0.5) / 24) * L)) + "px";
});
$("ciel").addEventListener("pointerleave", () => ($("lecture").hidden = true));

function raconterMeteo() {
  const h = new Date().getHours();
  const { current: c, hourly: hr, daily: j } = meteo;
  const deg = (v) => Math.round(v) + "°";
  const temps = (code) => TEMPS[code] || "temps variable";
  let texte = `Il fait ${deg(c.temperature_2m)} à ${LIEU.nom}, ${temps(c.weather_code)}.`;
  const pluie = hr.precipitation_probability.slice(0, 24).findIndex((v, i) => i > h && v >= 50);
  if (pluie > 0) texte += ` Pluie probable vers ${pluie} h.`;
  texte += h < 18
    ? ` Entre ${deg(j.temperature_2m_min[0])} et ${deg(j.temperature_2m_max[0])} aujourd'hui.`
    : ` Demain, entre ${deg(j.temperature_2m_min[1])} et ${deg(j.temperature_2m_max[1])}, ${temps(j.weather_code[1])}.`;
  $("meteo").textContent = texte;
}

async function chargerMeteo() {
  const aujourdhui = new Date().toDateString();
  const garde = lire("meteo");
  if (garde && garde.jour === aujourdhui && Date.now() - garde.quand < 20 * 60e3) meteo = garde.donnees;
  else {
    try {
      const r = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${LIEU.latitude}&longitude=${LIEU.longitude}` +
          "&current=temperature_2m,weather_code&hourly=temperature_2m,precipitation_probability" +
          "&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=Europe%2FParis&forecast_days=2"
      );
      if (!r.ok) throw new Error(r.status);
      meteo = await r.json();
      ecrire("meteo", { jour: aujourdhui, quand: Date.now(), donnees: meteo });
    } catch {
      if (garde && garde.jour === aujourdhui) meteo = garde.donnees;
      else { meteo = null; $("meteo").textContent = "La météo ne répond pas. Recharge la page pour réessayer."; }
    }
  }
  if (meteo) raconterMeteo();
  dessinerCiel();
}

/* ---------- Horloge ---------- */

let minute = "";
function horloge() {
  const d = new Date();
  const hm = d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
  if (hm === minute) return;
  minute = hm;
  $("heure").textContent = hm;
  $("heure").dateTime = hm;
  const jour = d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }).replace(/ 1 /, " 1er ");
  $("bonjour").textContent = `${d.getHours() >= 18 || d.getHours() < 5 ? "Bonsoir" : "Bonjour"} Rémi, on est ${jour}`;
  $("annee").textContent = d.getFullYear();
  if (meteo && d.getMinutes() % 20 === 0) chargerMeteo();
  else dessinerCiel();
}

/* ---------- Démarrage ---------- */

reglerTheme();
afficherFavoris();
afficherEspace();
horloge();
chargerMeteo();
setInterval(horloge, 1000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) { horloge(); chargerMeteo(); } });
new ResizeObserver(dessinerCiel).observe($("ciel"));
if (matchMedia("(hover: hover) and (pointer: fine)").matches) $("champ").focus({ preventScroll: true });
