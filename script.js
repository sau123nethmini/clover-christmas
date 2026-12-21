/* Clover Studio – Christmas Special
   To add your real designs: put the image in images/designs/ and set `img`
   on that design below, e.g. img: "images/designs/greeting-1.jpg".
   Designs without an image show a drawn sample card. */
{
const WHATSAPP = "94786904508";

const CATEGORIES = [
  { id: "greeting",   name: "Greeting Card",       price: 400, desc: "Your names and a personal Christmas message." },
  { id: "photo",      name: "Photo Greeting Card", price: 500, desc: "Add your own family or couple photo." },
  { id: "invitation", name: "Invitation Card",     price: 700, desc: "For Christmas parties, dinners and carol nights." },
  { id: "combo",      name: "Combo: Invite + Greeting", price: 800, desc: "A matching invitation and greeting card set.", best: true }
];

// Sample designs: replace names / add img paths with your real work
const DESIGNS = [
  { id: "g1", code: "GC-01", cat: "greeting", name: "Classic Pine",   img: "", theme: ["#1B3A2D", "#FFFFFF", "#F2C9A0"], top: "WISHING YOU", big: "Merry Christmas", small: "From our family to yours" },
  { id: "g2", code: "GC-02", cat: "greeting", name: "Candy Red",      img: "", theme: ["#B8322A", "#FFFFFF", "#FFE3D6"], top: "HAPPY HOLIDAYS", big: "Joy & Peace", small: "Season's greetings" },
  { id: "g3", code: "GC-03", cat: "greeting", name: "Snowy Cream",    img: "", theme: ["#FBF3E4", "#1B3A2D", "#B8322A"], top: "WARM WISHES", big: "Merry & Bright", small: "Love, the Silva family" },
  { id: "p1", code: "PC-01", cat: "photo",    name: "Family Frame",   img: "", theme: ["#F6EFE3", "#1B3A2D", "#1F6B4F"], top: "MERRY CHRISTMAS", big: "The Pereras", small: "Christmas 2026", photo: true },
  { id: "p2", code: "PC-02", cat: "photo",    name: "Cosy Night",     img: "", theme: ["#13261D", "#FFFFFF", "#F2C9A0"], top: "SEASON'S GREETINGS", big: "With Love", small: "Nimal & Sachini", photo: true },
  { id: "p3", code: "PC-03", cat: "photo",    name: "Ribbon Red",     img: "", theme: ["#8E2620", "#FFFFFF", "#F2C9A0"], top: "HAPPY HOLIDAYS", big: "Joy to All", small: "The Fernando family", photo: true },
  { id: "i1", code: "IC-01", cat: "invitation", name: "Christmas Party", img: "", theme: ["#1B3A2D", "#FFFFFF", "#F2C9A0"], top: "YOU'RE INVITED", big: "Christmas Party", small: "24 Dec · 7.00 pm" },
  { id: "i2", code: "IC-02", cat: "invitation", name: "Carol Night",     img: "", theme: ["#FBF3E4", "#1B3A2D", "#B8322A"], top: "JOIN US FOR", big: "Carol Night", small: "Sat · 6.30 pm" },
  { id: "i3", code: "IC-03", cat: "invitation", name: "Festive Dinner",  img: "", theme: ["#B8322A", "#FFFFFF", "#FFE3D6"], top: "PLEASE JOIN US", big: "Christmas Dinner", small: "25 Dec · 12.30 pm" },
  { id: "c1", code: "CB-01", cat: "combo", name: "Evergreen Set", img: "", theme: ["#1B3A2D", "#FFFFFF", "#F2C9A0"], top: "INVITE + WISHES", big: "Evergreen", small: "Matching set" },
  { id: "c2", code: "CB-02", cat: "combo", name: "Red Ribbon Set", img: "", theme: ["#B8322A", "#FFFFFF", "#FFE3D6"], top: "INVITE + WISHES", big: "Red Ribbon", small: "Matching set" }
];

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const catOf = (id) => CATEGORIES.find((c) => c.id === id);
const rs = (n) => "Rs. " + n.toLocaleString("en-LK");
const waLink = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

const tree = '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l5 7h-3l4 6h-4l3 5H7l3-5H6l4-6H7z"/><path d="M12 20v2"/></svg>';

function art(d) {
  if (d.img) return `<img src="${esc(d.img)}" alt="${esc(d.name)} design" loading="lazy">`;
  const [bg, ink, acc] = d.theme;
  return `<div class="mock" style="--c-bg:${bg};--c-ink:${ink};--c-acc:${acc}">
    ${d.photo ? `<div class="m-photo">${tree}</div>` : tree}
    <span class="m-top">${esc(d.top)}</span>
    <span class="m-big">${esc(d.big)}</span>
    <span class="m-small">${esc(d.small)}</span>
  </div>`;
}

/* prices */
$("priceGrid").innerHTML = CATEGORIES.map((c) => `
  <a class="price${c.best ? " best" : ""}" href="#designs" data-cat="${c.id}">
    ${c.best ? '<span class="tag">Best value</span>' : ""}
    <h3>${esc(c.name)}</h3>
    <p>${esc(c.desc)}</p>
    <strong>${rs(c.price)}</strong>
  </a>`).join("");

/* tabs + gallery */
const TABS = [{ id: "all", name: "All designs" }, ...CATEGORIES.map((c) => ({ id: c.id, name: c.name.split(":")[0] }))];
let current = "all";

function renderTabs() {
  $("tabs").innerHTML = TABS.map((t) =>
    `<button class="tab" role="tab" aria-selected="${t.id === current}" data-tab="${t.id}">${esc(t.name)}</button>`).join("");
}

function renderGallery() {
  const list = DESIGNS.filter((d) => current === "all" || d.cat === current);
  $("gallery").innerHTML = list.map((d, i) => {
    const c = catOf(d.cat);
    return `<div class="item" style="animation-delay:${i * 40}ms">
      <button class="thumb" data-preview="${d.id}" aria-label="Preview ${esc(d.name)}">${art(d)}</button>
      <div class="item-row"><b>${esc(d.code)} · ${esc(d.name)}</b><span>${esc(c.name.split(":")[0])} · ${rs(c.price)}</span></div>
      <a class="pick" href="#order" data-choose="${d.id}">Choose this design</a>
    </div>`;
  }).join("");
}

function setTab(id) { current = id; renderTabs(); renderGallery(); }

$("tabs").addEventListener("click", (e) => {
  const b = e.target.closest("[data-tab]");
  if (b) setTab(b.dataset.tab);
});
$("priceGrid").addEventListener("click", (e) => {
  const a = e.target.closest("[data-cat]");
  if (a) setTab(a.dataset.cat);
});

/* preview dialog */
const dlg = $("preview");
let previewing = null;

function openPreview(id) {
  const d = DESIGNS.find((x) => x.id === id);
  const c = catOf(d.cat);
  previewing = d;
  $("pvArt").innerHTML = art(d);
  $("pv-title").textContent = d.name;
  $("pv-cat").textContent = c.name + " · " + d.code;
  $("pv-price").textContent = rs(c.price);
  if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
}
function closePreview() { if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); }

$("gallery").addEventListener("click", (e) => {
  const p = e.target.closest("[data-preview]");
  if (p) return openPreview(p.dataset.preview);
  const ch = e.target.closest("[data-choose]");
  if (ch) chooseDesign(ch.dataset.choose);
});
$("pvClose").addEventListener("click", closePreview);
dlg.addEventListener("click", (e) => { if (e.target === dlg) closePreview(); });
$("pvChoose").addEventListener("click", () => { if (previewing) chooseDesign(previewing.id); closePreview(); });

/* order form */
const fCat = $("f-cat"), fDesign = $("f-design"), fName = $("f-name"), fMsg = $("f-msg");
fCat.innerHTML = CATEGORIES.map((c) => `<option value="${c.id}">${esc(c.name)} (${rs(c.price)})</option>`).join("");

function fillDesigns(keep) {
  const list = DESIGNS.filter((d) => d.cat === fCat.value);
  fDesign.innerHTML = list.map((d) => `<option value="${d.id}">${esc(d.code)} · ${esc(d.name)}</option>`).join("");
  if (keep && list.some((d) => d.id === keep)) fDesign.value = keep;
}

function updateOrder() {
  const c = catOf(fCat.value);
  const d = DESIGNS.find((x) => x.id === fDesign.value);
  $("f-total").textContent = rs(c.price);
  const lines = [
    "Hi Clover Studio! I'd like to order a Christmas card.",
    `Name: ${fName.value.trim() || "-"}`,
    `Card: ${c.name} (${rs(c.price)})`,
    `Design: ${d ? d.code + " " + d.name : "-"}`
  ];
  if (fMsg.value.trim()) lines.push(`Message: ${fMsg.value.trim()}`);
  $("sendLink").href = waLink(lines.join("\n"));
  $("formHint").textContent = "";
}

function chooseDesign(id) {
  const d = DESIGNS.find((x) => x.id === id);
  fCat.value = d.cat;
  fillDesigns(d.id);
  updateOrder();
  setTimeout(() => fName.focus({ preventScroll: true }), 400);
}

fCat.addEventListener("change", () => { fillDesigns(); updateOrder(); });
["input", "change"].forEach((ev) => $("orderForm").addEventListener(ev, updateOrder));
$("orderForm").addEventListener("submit", (e) => e.preventDefault());
$("sendLink").addEventListener("click", (e) => {
  if (!fName.value.trim()) {
    e.preventDefault();
    $("formHint").textContent = "Please add your name first.";
    fName.focus();
  }
});

/* mobile menu */
const menu = $("menu"), menuBtn = $("menuBtn");
menuBtn.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
menu.addEventListener("click", (e) => {
  if (e.target.closest("a")) { menu.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
});

/* Christmas countdown (viewer's local time) */
function tick() {
  const now = new Date();
  let xmas = new Date(now.getFullYear(), 11, 25);
  if (now.getMonth() === 11 && now.getDate() === 25) {
    $("countdown").innerHTML = '<p style="font-size:28px;color:var(--green);font-family:Lora,serif">Merry Christmas!</p>';
    return;
  }
  if (now > xmas) xmas = new Date(now.getFullYear() + 1, 11, 25);
  let s = Math.floor((xmas - now) / 1000);
  const d = Math.floor(s / 86400); s -= d * 86400;
  const h = Math.floor(s / 3600); s -= h * 3600;
  const m = Math.floor(s / 60); s -= m * 60;
  $("cd-d").textContent = d;
  $("cd-h").textContent = String(h).padStart(2, "0");
  $("cd-m").textContent = String(m).padStart(2, "0");
  $("cd-s").textContent = String(s).padStart(2, "0");
}
tick();
setInterval(tick, 1000);

/* gentle snow (off when the viewer prefers reduced motion) */
const cv = $("snow"), ctx = cv.getContext("2d");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
let flakes = [], raf = null;

function size() {
  cv.width = innerWidth; cv.height = innerHeight;
  const n = Math.min(70, Math.round(innerWidth / 18));
  flakes = Array.from({ length: n }, () => ({
    x: Math.random() * cv.width, y: Math.random() * cv.height,
    r: 1 + Math.random() * 2.5, s: 0.3 + Math.random() * 0.8, w: Math.random() * Math.PI * 2
  }));
}
function draw() {
  ctx.clearRect(0, 0, cv.width, cv.height);
  ctx.fillStyle = "rgba(160,190,175,0.55)";
  for (const f of flakes) {
    f.y += f.s; f.w += 0.01; f.x += Math.sin(f.w) * 0.4;
    if (f.y > cv.height + 5) { f.y = -5; f.x = Math.random() * cv.width; }
    ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
  }
  raf = requestAnimationFrame(draw);
}
function startSnow() {
  cancelAnimationFrame(raf); raf = null;
  ctx.clearRect(0, 0, cv.width, cv.height);
  if (!motion.matches && !document.hidden) draw();
}
addEventListener("resize", size);
motion.addEventListener?.("change", startSnow);
document.addEventListener("visibilitychange", startSnow);
size();
startSnow();

/* start */
renderTabs();
renderGallery();
fillDesigns();
updateOrder();
}
