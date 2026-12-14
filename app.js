const MONTHS = [
  { value: "01", name: "January", days: 31 },
  { value: "02", name: "February", days: 29 },
  { value: "03", name: "March", days: 31 },
  { value: "04", name: "April", days: 30 },
  { value: "05", name: "May", days: 31 },
  { value: "06", name: "June", days: 30 },
  { value: "07", name: "July", days: 31 },
  { value: "08", name: "August", days: 31 },
  { value: "09", name: "September", days: 30 },
  { value: "10", name: "October", days: 31 },
  { value: "11", name: "November", days: 30 },
  { value: "12", name: "December", days: 31 },
];

const TOTAL_DIGITS = 100000;
const SVG_NS = "http://www.w3.org/2000/svg";

// Pie geometry, in the SVG's own units. The top is drawn flat around (0,0)
// and laid back in perspective by squashing y.
const PIE = {
  cx: 300,
  cy: 215,
  tilt: 0.58,
  crustInner: 236,
  crustOuter: 250,
  crustRuler: 243,
  shellRadius: 224,
  spiralStart: 30,
  spiralGap: 26,
  spiralEnd: 206,
  digitStep: 27,
};

const WAX = [
  { fill: "url(#wax-0)", edge: "#0e7f74" },
  { fill: "url(#wax-1)", edge: "#1c3bb8" },
  { fill: "url(#wax-2)", edge: "#a81e1c" },
  { fill: "url(#wax-3)", edge: "#5426a8" },
];
const SPRINKLE_COLORS = ["#19b5a5", "#2e5bff", "#e8322f", "#7b3fe4", "#fff1e0"];

const PEN_LOOP =
  '<svg class="pen-loop" viewBox="0 0 120 48" preserveAspectRatio="none" aria-hidden="true"><path d="M14 30C6 16 34 5 64 5c30 0 52 8 50 21-2 14-30 19-58 18C28 43 5 37 8 23 10 15 22 9 38 7"/></svg>';

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let piDigits = "";
let signs = {};
let slots = [];
let digitNodes = [];
let frontStart = 0;
let windowStart = 0;
let state = "loading"; // loading | idle | searching | lit | blowing | served
let current = null;
let runId = 0;
let digitAscent = 0.5; // height of a Baloo 2 digit above its baseline, in em

const CANDLE = { size: 78, spacing: 45, standBack: 15 };

const monthSelect = document.getElementById("month");
const daySelect = document.getElementById("day");
const form = document.getElementById("birthday-form");
const errorNode = document.getElementById("form-error");
const keyPreview = document.getElementById("key-preview");
const lightButton = document.getElementById("light");
const blowButton = document.getElementById("blow");
const ticketNode = document.getElementById("ticket");
const captionNode = document.getElementById("pie-caption");
const statusNode = document.getElementById("status");
const pieSvg = document.getElementById("pie");
const digitsGroup = document.getElementById("digits");
const shellsGroup = document.getElementById("shells");
const sprinklesGroup = document.getElementById("sprinkles");
const rosette = document.getElementById("rosette");
const candlesGroup = document.getElementById("candles");

setupMonthSelect();
setupDaySelect(monthSelect.value);
updateKeyPreview();
buildPie();
showBlankTicket();

monthSelect.addEventListener("change", onDateChange);
daySelect.addEventListener("change", onDateChange);
form.addEventListener("submit", onSubmit);
blowButton.addEventListener("click", blowOut);
candlesGroup.addEventListener("click", () => {
  if (state === "lit") blowOut();
});
ticketNode.addEventListener("click", onTicketAction);

init().catch((error) => {
  console.error(error);
  setLightLabel("Light the candles");
  lightButton.disabled = true;
  errorNode.textContent = "The pie didn't bake: the pi digits failed to load. Refresh the page to try again.";
});

async function init() {
  const [piResponse, signsResponse] = await Promise.all([
    fetch("./data/pi-100k.txt"),
    fetch("./data/pi-signs.json"),
  ]);

  if (!piResponse.ok || !signsResponse.ok) {
    throw new Error("Data fetch failed.");
  }

  digitAscent = await measureDigitAscent();
  piDigits = (await piResponse.text()).replace(/\D/g, "").slice(0, TOTAL_DIGITS);
  signs = await signsResponse.json();

  if (piDigits.length !== TOTAL_DIGITS) {
    throw new Error("pi file is missing required digits.");
  }

  windowStart = 0;
  paintDigits(0);
  if (!reduceMotion.matches) {
    digitsGroup.classList.add("is-piping");
    setTimeout(() => digitsGroup.classList.remove("is-piping"), 1400);
  }

  state = "idle";
  lightButton.disabled = false;
  setLightLabel("Light the candles");
}

async function measureDigitAscent() {
  try {
    await document.fonts.load("800 100px 'Baloo 2'");
    const context = document.createElement("canvas").getContext("2d");
    context.font = "800 100px 'Baloo 2'";
    const ascent = context.measureText("0123456789").actualBoundingBoxAscent / 100;
    return ascent > 0.2 && ascent < 1 ? ascent : 0.5;
  } catch {
    return 0.5;
  }
}

/* ---------- Form ---------- */

function setupMonthSelect() {
  monthSelect.innerHTML = MONTHS.map(
    (month) => `<option value="${month.value}">${month.name}</option>`
  ).join("");
}

function setupDaySelect(monthValue, selectedDay = null) {
  const month = MONTHS.find((item) => item.value === monthValue);
  const days = month ? month.days : 31;
  const selected = selectedDay && Number(selectedDay) <= days ? selectedDay : "01";

  const options = [];
  for (let day = 1; day <= days; day += 1) {
    const dayValue = String(day).padStart(2, "0");
    const isSelected = dayValue === selected ? " selected" : "";
    options.push(`<option value="${dayValue}"${isSelected}>${day}</option>`);
  }
  daySelect.innerHTML = options.join("");
}

function onDateChange(event) {
  if (event.target === monthSelect) {
    setupDaySelect(monthSelect.value, daySelect.value);
  }
  updateKeyPreview();
  errorNode.textContent = "";

  // A new date means a new order: candles that are still burning go, and the
  // light action comes back.
  if (state === "lit") clearCandles();
  if (state === "lit" || state === "served") {
    showLight();
    state = "idle";
  }
}

function updateKeyPreview() {
  keyPreview.textContent = `${monthSelect.value}${daySelect.value}`;
}

function setLightLabel(text) {
  lightButton.querySelector(".btn-label").textContent = text;
}

function showLight() {
  blowButton.hidden = true;
  lightButton.hidden = false;
}

function hideActions() {
  lightButton.hidden = true;
  blowButton.hidden = true;
}

function showBlow() {
  lightButton.hidden = true;
  blowButton.hidden = false;
}

async function onSubmit(event) {
  event.preventDefault();
  if (state === "loading" || state === "searching" || state === "blowing") return;

  errorNode.textContent = "";
  const month = monthSelect.value;
  const day = daySelect.value;

  if (!month || !day) {
    errorNode.textContent = "Pick a month and a day first.";
    return;
  }

  const myRun = ++runId;
  const key = `${month}${day}`;
  const monthInfo = MONTHS.find((item) => item.value === month);
  const dateLabel = `${monthInfo.name} ${Number(day)}`;

  const firstIndex = piDigits.indexOf(key);
  const echoes = findOccurrences(piDigits, key);

  showBlankTicket();
  clearCandles();
  clearHits();
  sprinklesGroup.replaceChildren();

  if (firstIndex === -1) {
    const fallbackDigit = deterministicDigit(key);
    current = {
      key,
      dateLabel,
      firstIndex: -1,
      echoes,
      anchorDigit: fallbackDigit,
      sign: signs[String(fallbackDigit)],
    };
    captionNode.textContent = `${dateLabel} (${key}) isn't in these 100,000 digits. Infinity is patient; your sign is below.`;
    announce(`${dateLabel} was not found in the first 100,000 digits of pi.`);
    renderTicket(current);
    return;
  }

  current = {
    key,
    dateLabel,
    firstIndex,
    echoes,
    anchorDigit: Number(piDigits[firstIndex]),
    sign: signs[piDigits[firstIndex]],
  };

  state = "searching";
  lightButton.disabled = true;
  monthSelect.disabled = true;
  daySelect.disabled = true;
  setLightLabel("Searching the pie…");

  const targetStart = clampStart(firstIndex - frontStart);
  await streamTo(targetStart, myRun);
  if (myRun !== runId) return;

  monthSelect.disabled = false;
  daySelect.disabled = false;
  lightButton.disabled = false;
  setLightLabel("Light the candles");

  const firstSlot = firstIndex - windowStart;
  markHits(firstSlot);
  placeRosette(firstIndex);
  scatterSprinkles(echoes);
  placeCandles(key, firstSlot);

  const position = (firstIndex + 1).toLocaleString();
  const timesText = echoes.length === 1 ? "the only time" : `all ${echoes.length} times`;
  captionNode.innerHTML = `${escapeHtml(dateLabel)} first lands at <strong>digit&nbsp;${position}</strong>. Sprinkles on the crust mark ${timesText} it appears.`;
  pieSvg.setAttribute("aria-label", `Pie with four candles reading ${key}, standing on digit ${position} of pi.`);
  announce(`Found. ${dateLabel} first appears at digit ${position} of pi. The candles are lit.`);

  state = "lit";
  showBlow();
}

function clampStart(start) {
  return Math.max(0, Math.min(start, TOTAL_DIGITS - slots.length));
}

function findOccurrences(haystack, needle) {
  const found = [];
  let index = 0;

  while (index < haystack.length) {
    const matchIndex = haystack.indexOf(needle, index);
    if (matchIndex === -1) break;
    found.push(matchIndex);
    index = matchIndex + needle.length;
  }

  return found;
}

function deterministicDigit(key) {
  let hash = 0;
  for (const char of key) {
    hash = (hash * 31 + Number(char)) % 10;
  }
  return hash;
}

/* ---------- Pie drawing ---------- */

function buildPie() {
  // Fluted crust edge.
  const points = [];
  const scallops = 56;
  for (let i = 0; i <= 720; i += 1) {
    const a = (i / 720) * Math.PI * 2;
    const r = PIE.crustOuter + 9 * Math.pow(Math.abs(Math.sin((a * scallops) / 2)), 0.7);
    points.push(`${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`);
  }
  document.getElementById("crust-edge").setAttribute("d", `M${points.join("L")}Z`);

  // Piped shell border round the ganache.
  const shellCount = 46;
  const shellPath = "M-10.5 0C-7 -7.5 6 -7.5 10.5 0C5 3.6 -5 3.6 -10.5 0Z";
  const shells = [];
  for (let i = 0; i < shellCount; i += 1) {
    const a = (i / shellCount) * Math.PI * 2;
    const x = PIE.shellRadius * Math.cos(a);
    const y = PIE.shellRadius * Math.sin(a);
    const rot = (a * 180) / Math.PI + 90;
    shells.push(`<path d="${shellPath}" transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${rot.toFixed(2)})"/>`);
  }
  shellsGroup.innerHTML = shells.join("");

  // The spiral the digits are piped along: outward, reading left to right
  // across the front of the pie.
  const c = PIE.spiralGap / (Math.PI * 2);
  const phi0 = Math.PI / 2;
  let t = 0;
  slots = [];
  for (;;) {
    const r = PIE.spiralStart + c * t;
    if (r > PIE.spiralEnd) break;
    const phi = phi0 - t;
    slots.push({
      x: r * Math.cos(phi),
      y: r * Math.sin(phi),
      rot: (phi * 180) / Math.PI - 90,
      r,
      phi,
    });
    t += PIE.digitStep / Math.sqrt(r * r + c * c);
  }

  // The slot nearest the front of the outer ring is where a birthday lands.
  let best = 0;
  let bestDistance = Infinity;
  slots.forEach((slot, index) => {
    if (slot.r < PIE.spiralEnd - PIE.spiralGap || index > slots.length - 4) return;
    const delta = Math.abs(angleDiff(slot.phi, Math.PI / 2));
    if (delta < bestDistance) {
      bestDistance = delta;
      best = index;
    }
  });
  frontStart = best - 1;

  digitsGroup.innerHTML = slots
    .map(
      (slot, index) =>
        `<text x="${slot.x.toFixed(2)}" y="${slot.y.toFixed(2)}" transform="rotate(${slot.rot.toFixed(2)} ${slot.x.toFixed(2)} ${slot.y.toFixed(2)})" style="--n:${index}"></text>`
    )
    .join("");
  digitNodes = Array.from(digitsGroup.children);

  buildRuler();
  placeRosette(0);
}

function buildRuler() {
  // Piped graduations every 5,000 digits; the quarter marks are longer.
  const ticks = [];
  for (let i = 0; i < 20; i += 1) {
    const index = i * 5000;
    const major = i % 5 === 0;
    const inner = rulerPoint(index, major ? 233 : 237);
    const outer = rulerPoint(index, major ? 253 : 249);
    ticks.push(
      `<line x1="${inner.x.toFixed(1)}" y1="${inner.y.toFixed(1)}" x2="${outer.x.toFixed(1)}" y2="${outer.y.toFixed(1)}" stroke-width="${major ? 4.5 : 2.6}"/>`
    );
  }
  document.getElementById("ruler-ticks").innerHTML = ticks.join("");

  // Upright labels printed beside the quarter marks, outside the pie.
  // Side labels sit above the 3 and 9 o'clock ticks, where the board curves
  // away and leaves clear floor; the halfway mark sits below the front rim.
  const labels = [
    { text: "0", x: PIE.cx, y: 62, anchor: "middle" },
    { text: "25K", x: 598, y: 150, anchor: "end" },
    { text: "50K", x: PIE.cx, y: 452, anchor: "middle" },
    { text: "75K", x: 2, y: 150, anchor: "start" },
  ];
  document.getElementById("ruler-labels").innerHTML = labels
    .map(({ text, x, y, anchor }) => `<text x="${x}" y="${y}" text-anchor="${anchor}">${text}</text>`)
    .join("");
}

function angleDiff(a, b) {
  let d = (a - b) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}

function paintDigits(start) {
  for (let i = 0; i < digitNodes.length; i += 1) {
    const digit = piDigits[start + i] || "";
    const node = digitNodes[i];
    if (node.textContent !== digit) node.textContent = digit;
  }
}

function clearHits() {
  digitsGroup.querySelectorAll(".is-hit").forEach((node) => node.classList.remove("is-hit"));
}

function markHits(firstSlot) {
  for (let k = 0; k < 4; k += 1) {
    digitNodes[firstSlot + k]?.classList.add("is-hit");
  }
}

function rulerPoint(index, radius = PIE.crustRuler) {
  // 0 sits at the back of the pie; the crust runs clockwise to digit 100,000.
  const a = -Math.PI / 2 + (index / TOTAL_DIGITS) * Math.PI * 2;
  return { x: radius * Math.cos(a), y: radius * Math.sin(a), deg: (a * 180) / Math.PI };
}

function placeRosette(index) {
  const p = rulerPoint(index);
  rosette.setAttribute("transform", `translate(${p.x.toFixed(2)} ${p.y.toFixed(2)})`);
}

function scatterSprinkles(echoes) {
  const nodes = echoes.map((index, n) => {
    const jitter = ((index * 7919) % 7) - 3;
    const p = rulerPoint(index, PIE.crustRuler + jitter);
    const tilt = p.deg + 90 + (((index * 31) % 50) - 25);
    const color = SPRINKLE_COLORS[n % SPRINKLE_COLORS.length];
    return `<g transform="translate(${p.x.toFixed(2)} ${p.y.toFixed(2)}) rotate(${tilt.toFixed(1)})"><rect class="sprinkle" x="-6" y="-2.2" width="12" height="4.4" rx="2.2" fill="${color}" style="--n:${n}"/></g>`;
  });
  sprinklesGroup.innerHTML = nodes.join("");
}

function streamTo(target, myRun) {
  const from = windowStart;
  const distance = target - from;

  if (reduceMotion.matches || distance === 0) {
    windowStart = target;
    paintDigits(target);
    placeRosette(target + frontStart);
    return Promise.resolve();
  }

  const duration = Math.min(2100, 900 + Math.log10(Math.abs(distance) + 1) * 260);

  return new Promise((resolve) => {
    const startTime = performance.now();

    function frame(now) {
      if (myRun !== runId) {
        resolve();
        return;
      }
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 4);
      const start = Math.round(from + distance * eased);

      if (start !== windowStart || t === 1) {
        windowStart = start;
        paintDigits(start);
        const searching = Math.min(TOTAL_DIGITS, start + frontStart + 1);
        placeRosette(searching - 1);
        captionNode.textContent = `Searching digit\u00a0${searching.toLocaleString()} of 100,000…`;
      }

      if (t < 1) {
        requestAnimationFrame(frame);
      } else {
        resolve();
      }
    }

    requestAnimationFrame(frame);
  });
}

/* ---------- Candles ---------- */

function project(slot) {
  return { x: PIE.cx + slot.x, y: PIE.cy + slot.y * PIE.tilt };
}

function placeCandles(key, firstSlot) {
  const feet = [];
  for (let k = 0; k < 4; k += 1) {
    const slot = slots[firstSlot + k];
    if (!slot) continue;
    feet.push({ k, ...project(slot), digit: key[k] });
  }
  if (!feet.length) return;

  // Number candles are wider than piped digits: spread them evenly about the
  // middle of the four digits and stand them just behind, so the lit digits
  // stay readable in front of the wax.
  const midX = feet.reduce((sum, f) => sum + f.x, 0) / feet.length;
  const pieces = feet.map((f, n) => ({
    ...f,
    x: midX + (n - (feet.length - 1) / 2) * CANDLE.spacing,
    y: f.y - CANDLE.standBack,
  }));

  // Draw back-to-front so nearer candles overlap farther ones.
  pieces.sort((a, b) => a.y - b.y);

  const glyphTop = CANDLE.size * digitAscent;

  candlesGroup.innerHTML = pieces
    .map(({ k, x, y, digit }) => {
      const wax = WAX[k];
      const base = y + 6;
      const top = base - glyphTop;
      const X = x.toFixed(1);
      return `
      <g style="--i:${k}">
        <ellipse cx="${(x + 10).toFixed(1)}" cy="${(base + 1).toFixed(1)}" rx="22" ry="6" fill="#120402" opacity="0.6" filter="url(#blur-small)"/>
        <g class="candle-body">
          <text class="candle-numeral" x="${X}" y="${base.toFixed(1)}" fill="${wax.fill}" stroke="${wax.edge}">${digit}</text>
          <line x1="${X}" y1="${(top + 2).toFixed(1)}" x2="${(x + 0.8).toFixed(1)}" y2="${(top - 9).toFixed(1)}" stroke="#f1e4d2" stroke-width="2.6" stroke-linecap="round"/>
          <g class="flame">
            <g class="flame-body">
              <path d="M${X} ${(top - 7).toFixed(1)}c8.5 -4 9.5 -16 0 -31c-9.5 15 -8.5 27 0 31Z" fill="#ffb21e"/>
              <path d="M${X} ${(top - 8.5).toFixed(1)}c3.8 -2 4.5 -8.5 0 -16c-4.5 7.5 -3.8 14 0 16Z" fill="#fff3c2"/>
            </g>
          </g>
          <path class="smoke" d="M${X} ${(top - 12).toFixed(1)}c-7 -9 7 -15 0 -24s7 -15 0 -24"/>
        </g>
      </g>`;
    })
    .join("");

  candlesGroup.classList.remove("is-out", "is-leaving");
  // Light them once they have landed.
  requestAnimationFrame(() => candlesGroup.classList.add("is-lit"));
}

function clearCandles() {
  candlesGroup.classList.remove("is-lit", "is-out", "is-leaving");
  candlesGroup.replaceChildren();
  pieSvg.removeAttribute("aria-label");
}

function blowOut() {
  if (state !== "lit" || !current) return;
  state = "blowing";
  blowButton.disabled = true;

  candlesGroup.classList.remove("is-lit");
  candlesGroup.classList.add("is-out");
  announce("Candles out. Your order slip is ready.");

  const delay = reduceMotion.matches ? 0 : 650;
  setTimeout(() => {
    blowButton.disabled = false;
    // This order is served: the next one starts from "Bake another" or a new date.
    hideActions();
    state = "served";
    renderTicket(current);
  }, delay);
}

/* ---------- Ticket ---------- */

// On wide screens the slip sits beside the pie, so an unfilled carbon form
// waits there; narrow screens hide it until there is something to read.
function showBlankTicket() {
  ticketNode.classList.remove("is-in");
  ticketNode.classList.add("is-blank");
  ticketNode.innerHTML = ticketBlank();
  ticketNode.hidden = false;
}

function ticketBlank() {
  const box = '<svg class="tick" viewBox="0 0 20 20" aria-hidden="true"><rect x="1.5" y="2.5" width="16" height="16" rx="1"/></svg>';
  const blank = '<span class="blank"></span>';
  return `
    <div aria-hidden="true">
      <p class="stamp">
        <span class="stamp-name">Birthday-Pi</span>
        <span class="stamp-host">${escapeHtml(siteAddress())}</span>
      </p>
      <div class="ticket-head">
        <p class="ticket-title"><span class="print">Order for</span>${blank}</p>
      </div>
      <dl class="form-grid facts">
        <div class="cell"><dt>First found at digit</dt><dd></dd></div>
        <div class="cell"><dt>Times in 100,000 digits</dt><dd></dd></div>
        <div class="cell"><dt>Anchor digit</dt><dd></dd></div>
      </dl>
      <div class="neigh">
        <p class="print">Where it sits in <span class="pi">π</span></p>
        <div class="blank-lines"><span></span></div>
      </div>
      <div class="sign">
        <p class="sign-line"><span class="print">Pi Sign</span>${blank}</p>
        <ul class="traits">${`<li>${box}${blank}</li>`.repeat(4)}</ul>
        <dl class="form-grid pair">
          <div class="cell"><dt>Sacred number</dt><dd></dd></div>
          <div class="cell"><dt>Pairs well with</dt><dd></dd></div>
        </dl>
        <div class="oracle">
          <p class="print">Oracle reading</p>
          <div class="blank-lines"><span></span><span></span><span></span></div>
        </div>
      </div>
    </div>
    <p class="blank-note">Pick a birthday and light the candles. Blow them out and the baker fills in this slip.</p>`;
}

function renderTicket(data) {
  ticketNode.innerHTML = data.firstIndex === -1 ? ticketNotFound(data) : ticketFound(data);
  ticketNode.hidden = false;
  ticketNode.classList.remove("is-in", "is-blank");
  void ticketNode.offsetWidth;
  ticketNode.classList.add("is-in");

  const top = ticketNode.getBoundingClientRect().top;
  if (top > window.innerHeight * 0.55) {
    ticketNode.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
  }
}

function ticketFound({ key, dateLabel, firstIndex, echoes, anchorDigit, sign }) {
  const position = (firstIndex + 1).toLocaleString();
  const before = piDigits.slice(Math.max(0, firstIndex - 5), firstIndex);
  const after = piDigits.slice(firstIndex + 4, firstIndex + 9);
  const from = Math.max(1, firstIndex - 4).toLocaleString();
  const to = Math.min(TOTAL_DIGITS, firstIndex + 9).toLocaleString();

  return `
    ${ticketHead(dateLabel, key)}
    <dl class="form-grid facts">
      <div class="cell"><dt>First found at digit</dt><dd>${position}</dd></div>
      <div class="cell"><dt>Times in 100,000 digits</dt><dd>${echoes.length.toLocaleString()}</dd></div>
      <div class="cell"><dt>Anchor digit</dt><dd>${anchorDigit}</dd></div>
    </dl>
    <div class="neigh">
      <p class="print">Where it sits in <span class="pi">π</span></p>
      <p class="neigh-digits" aria-label="Digits ${from} to ${to}: ${before} then ${key} then ${after}">${firstIndex > 5 ? "…" : ""}${before}<mark>${key}${PEN_LOOP}</mark>${after}…</p>
      <p class="neigh-note">Digits ${from} to ${to}. Your sign comes from the digit where it lands.</p>
    </div>
    ${signBlock(sign, anchorDigit)}
    ${ticketFoot()}
  `;
}

function ticketNotFound({ key, dateLabel, anchorDigit, sign }) {
  return `
    ${ticketHead(dateLabel, key)}
    <dl class="form-grid facts">
      <div class="cell"><dt>First found at digit</dt><dd>Not yet</dd></div>
      <div class="cell"><dt>Times in 100,000 digits</dt><dd>0</dd></div>
      <div class="cell"><dt>Anchor digit (fallback)</dt><dd>${anchorDigit}</dd></div>
    </dl>
    <p class="neigh-note">We couldn't find this birthday key in the first 100,000 digits we searched. Infinity is patient though, and your story still has a sign.</p>
    ${signBlock(sign, anchorDigit)}
    ${ticketFoot()}
  `;
}

function siteAddress() {
  const path = window.location.pathname.replace(/index\.html$/, "").replace(/\/$/, "");
  return `${window.location.host}${path}`;
}

function ticketHead(dateLabel, key) {
  return `
    <p class="stamp" aria-label="Birthday-Pi, ${escapeHtml(siteAddress())}">
      <span class="stamp-name">Birthday-Pi</span>
      <span class="stamp-host">${escapeHtml(siteAddress())}</span>
    </p>
    <div class="ticket-head">
      <h3 class="ticket-title"><span class="print">Order for</span><span class="hand">${escapeHtml(dateLabel)}</span></h3>
      <p class="slip-key"><span class="print">Key</span> <span class="hand">${key}</span></p>
    </div>`;
}

function signBlock(sign, digit) {
  if (!sign) {
    return `<p class="neigh-note">Pi Sign data is unavailable right now.</p>`;
  }

  const tick =
    '<svg class="tick" viewBox="0 0 20 20" aria-hidden="true"><rect x="1.5" y="2.5" width="16" height="16" rx="1"/><path d="M4.5 10.5l4 4.5 9-13"/></svg>';
  const traits = sign.traits.map((trait) => `<li>${tick}${escapeHtml(trait)}</li>`).join("");
  const compatible = sign.compatible
    .map((item) => `<span class="pair-item">${escapeHtml(item)}</span>`)
    .join("");

  return `
    <section class="sign" aria-labelledby="sign-name">
      <h3 id="sign-name" class="sign-line">
        <span class="print">Pi Sign</span>
        <span class="sign-name">${escapeHtml(sign.name)}</span>
        <span class="hand sign-no">no. ${digit}</span>
      </h3>
      <ul class="traits" aria-label="Traits">${traits}</ul>
      <dl class="form-grid pair">
        <div class="cell"><dt>Sacred number</dt><dd>${escapeHtml(String(sign.sacredNumber))}</dd></div>
        <div class="cell"><dt>Pairs well with</dt><dd class="list">${compatible}</dd></div>
      </dl>
      <div class="oracle">
        <p class="print">Oracle reading</p>
        <p class="oracle-text">${escapeHtml(sign.oracle)}</p>
      </div>
    </section>`;
}

function ticketFoot() {
  return `
    <p class="fine">The position and count are real π. The sign and oracle are just for fun.</p>
    <div class="ticket-actions">
      <button type="button" class="btn btn-choc" data-action="again">Bake another</button>
      <button type="button" class="btn btn-line" data-action="share">Share my sign</button>
    </div>`;
}

async function onTicketAction(event) {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  if (button.dataset.action === "again") {
    clearCandles();
    clearHits();
    showLight();
    state = "idle";
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" });
    monthSelect.focus({ preventScroll: true });
    return;
  }

  if (button.dataset.action === "share" && current) {
    const text = shareText(current);
    const url = window.location.href.split("#")[0];
    try {
      if (navigator.share) {
        await navigator.share({ title: "My Pi Sign", text, url });
        return;
      }
      await navigator.clipboard.writeText(`${text} ${url}`);
      flashLabel(button, "Copied to clipboard");
    } catch (error) {
      if (error && error.name === "AbortError") return;
      flashLabel(button, "Couldn't share, try a screenshot");
    }
  }
}

function shareText({ dateLabel, firstIndex, echoes, sign }) {
  const name = sign ? sign.name : "a mystery";
  if (firstIndex === -1) {
    return `My birthday (${dateLabel}) isn't in the first 100,000 digits of π, but my Pi Sign is ${name}.`;
  }
  return `My birthday (${dateLabel}) first shows up at digit ${(firstIndex + 1).toLocaleString()} of π and appears ${echoes.length} times in the first 100,000 digits. My Pi Sign is ${name}.`;
}

function flashLabel(button, text) {
  const original = button.textContent;
  button.textContent = text;
  setTimeout(() => {
    button.textContent = original;
  }, 2200);
}

function announce(message) {
  statusNode.textContent = message;
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
