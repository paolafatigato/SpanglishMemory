const MIX = "Mix";
const PAIR_CHOICES = [6, 8, 10, 12];
const TEAM_CHOICES = [1, 2, 3, 4];
const TEAM_COLORS = ["#FE5007", "#55699f", "#3F784C", "#A30B37"];
const MISS_TIME = 2500;   // quanto restano scoperte due carte sbagliate (ms)
const MATCH_TIME = 2800;  // quanto resta il riquadro con l'emoji (ms)

const $ = id => document.getElementById(id);

const settings = { topic: MIX, pairs: 8, teams: 2 };
let sound = true;

let cards = [];      // carte della partita
let open = [];       // carte scoperte in questo turno (massimo 2)
let found = [];      // coppie trovate
let scores = [];
let turn = 0;
let moves = 0;
let missTimer = null;
let matchTimer = null;

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function wordsFor(topic) {
  return topic === MIX ? Object.values(TOPICS).flat() : TOPICS[topic];
}

/* ---------- MENU ---------- */

function buildOptions(boxId, values, key, label = v => v) {
  const box = $(boxId);
  box.innerHTML = "";
  values.forEach(value => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "option";
    b.textContent = label(value);
    b.classList.toggle("selected", settings[key] === value);
    b.disabled = key === "pairs" && value > wordsFor(settings.topic).length;
    b.addEventListener("click", () => {
      settings[key] = value;
      buildMenu();
    });
    box.appendChild(b);
  });
}

function buildMenu() {
  const max = wordsFor(settings.topic).length;
  if (settings.pairs > max) {
    settings.pairs = Math.max(...PAIR_CHOICES.filter(n => n <= max));
  }
  buildOptions("optTopic", [...Object.keys(TOPICS), MIX], "topic");
  buildOptions("optPairs", PAIR_CHOICES, "pairs");
  buildOptions("optTeams", TEAM_CHOICES, "teams", n => n === 1 ? "Tutta la classe" : `${n} squadre`);
}

function showMenu() {
  clearTimers();
  $("end").hidden = true;
  $("match").hidden = true;
  $("game").hidden = true;
  $("menu").hidden = false;
}

/* ---------- PARTITA ---------- */

function clearTimers() {
  clearTimeout(missTimer);
  clearTimeout(matchTimer);
  window.speechSynthesis?.cancel();
}

function startGame() {
  clearTimers();
  const chosen = shuffle(wordsFor(settings.topic)).slice(0, settings.pairs);
  const deck = chosen.flatMap(([es, en, emoji], pair) => [
    { pair, lang: "es", word: es, es, en, emoji },
    { pair, lang: "en", word: en, es, en, emoji }
  ]);

  open = [];
  found = [];
  moves = 0;
  turn = 0;
  scores = Array(settings.teams).fill(0);

  $("menu").hidden = true;
  $("end").hidden = true;
  $("match").hidden = true;
  $("game").hidden = false;

  const board = $("board");
  board.innerHTML = "";
  cards = shuffle(deck).map((data, i) => {
    const el = document.createElement("button");
    el.type = "button";
    el.className = `card ${data.lang}`;
    el.innerHTML = `
      <span class="inner">
        <span class="face back card-back"></span>
        <span class="face front">
          <span class="lang">${data.lang === "es" ? "ESPAÑOL" : "ENGLISH"}</span>
          <span class="emoji"></span>
          <span class="word">${data.word}</span>
        </span>
      </span>`;
    el.setAttribute("aria-label", `Carta ${i + 1}`);
    const card = { ...data, el, matched: false };
    el.addEventListener("click", () => flip(card));
    board.appendChild(el);
    return card;
  });

  drawScores();
  layout();
}

function flip(card) {
  if (card.matched) {
    speak(card.word, card.lang);
    return;
  }
  // se ci sono due carte sbagliate ancora scoperte, un tocco le richiude subito
  if (open.length === 2) {
    closeOpen();
  }
  if (open.includes(card)) return;

  card.el.classList.add("flipped");
  card.el.setAttribute("aria-label", card.word);
  open.push(card);
  speak(card.word, card.lang);

  if (open.length === 2) check();
}

function check() {
  const [a, b] = open;
  moves++;

  if (a.pair === b.pair) {
    open = [];
    [a, b].forEach(c => {
      c.matched = true;
      c.el.classList.add("matched");
      c.el.querySelector(".emoji").textContent = c.emoji; // l'emoji esiste solo da ora
    });
    scores[turn]++;
    found.push(a);
    drawScores();
    matchTimer = setTimeout(() => showMatch(a), 600);
  } else {
    missTimer = setTimeout(closeOpen, MISS_TIME);
  }
}

function closeOpen() {
  clearTimeout(missTimer);
  open.forEach(c => {
    c.el.classList.remove("flipped");
    c.el.setAttribute("aria-label", `Carta ${cards.indexOf(c) + 1}`);
  });
  open = [];
  turn = (turn + 1) % settings.teams; // coppia sbagliata: tocca alla squadra dopo
  drawScores();
}

function showMatch(card) {
  $("matchEmoji").textContent = card.emoji;
  $("matchEs").textContent = card.es;
  $("matchEn").textContent = card.en;
  $("match").hidden = false;
  matchTimer = setTimeout(hideMatch, MATCH_TIME);
}

function hideMatch() {
  clearTimeout(matchTimer);
  $("match").hidden = true;
  if (found.length === settings.pairs) showEnd();
}

function drawScores() {
  const box = $("scores");
  box.innerHTML = "";
  if (settings.teams === 1) {
    box.innerHTML = `<span class="score active" style="--team:${TEAM_COLORS[1]}">
      Coppie: ${found.length} / ${settings.pairs} · Tentativi: ${moves}</span>`;
    return;
  }
  scores.forEach((points, i) => {
    const s = document.createElement("span");
    s.className = "score" + (i === turn ? " active" : "");
    s.style.setProperty("--team", TEAM_COLORS[i]);
    s.textContent = `${i === turn ? "👉 " : ""}Squadra ${i + 1}: ${points}`;
    box.appendChild(s);
  });
}

function showEnd() {
  if (settings.teams === 1) {
    $("endTitle").textContent = "🎉 ¡Muy bien! Well done!";
    $("endText").textContent = `Avete trovato tutte le coppie in ${moves} tentativi.`;
  } else {
    const best = Math.max(...scores);
    const winners = scores.map((p, i) => p === best ? i + 1 : null).filter(Boolean);
    $("endTitle").textContent = winners.length === 1
      ? `🏆 Vince la squadra ${winners[0]}!`
      : `🤝 Pareggio: squadre ${winners.join(" e ")}!`;
    $("endText").textContent = scores.map((p, i) => `Squadra ${i + 1}: ${p}`).join("  ·  ");
  }
  // ripasso finale: toccando una parola si ascolta
  const list = $("endList");
  list.innerHTML = "";
  found.forEach(c => {
    const row = document.createElement("div");
    row.className = "review";
    row.innerHTML = `<span>${c.emoji}</span>
      <button type="button" class="t-es">${c.es}</button>
      <button type="button" class="t-en">${c.en}</button>`;
    const [es, en] = row.querySelectorAll("button");
    es.addEventListener("click", () => speak(c.es, "es"));
    en.addEventListener("click", () => speak(c.en, "en"));
    list.appendChild(row);
  });
  $("end").hidden = false;
}

/* ---------- DIMENSIONE DELLE CARTE (tutto visibile sulla LIM) ---------- */

function layout() {
  if ($("game").hidden || !cards.length) return;
  const area = $("boardArea");
  const W = area.clientWidth;
  const H = area.clientHeight;
  const n = cards.length;
  const gap = Math.max(8, Math.min(W, H) * 0.018);
  const RATIO = 1.3; // larghezza / altezza ideale di una carta

  // solo griglie complete (nessuno spazio vuoto): si sceglie quella
  // con le carte di forma più vicina a quella ideale
  let best = null;
  for (let cols = 2; cols <= n / 2; cols++) {
    if (n % cols !== 0) continue;
    const rows = n / cols;
    const w = (W - gap * (cols - 1)) / cols;
    const h = (H - gap * (rows - 1)) / rows;
    const distance = Math.abs(Math.log(w / h / RATIO));
    if (!best || distance < best.distance) best = { cols, rows, w, h, distance };
  }

  // le carte si allungano fino a riempire tutta l'area
  const side = Math.min(best.w, best.h);
  const board = $("board");
  board.style.gap = `${gap}px`;
  board.style.gridTemplateColumns = `repeat(${best.cols}, 1fr)`;
  board.style.gridTemplateRows = `repeat(${best.rows}, 1fr)`;
  board.style.setProperty("--h", `${side}px`);

  cards.forEach(c => {
    const size = Math.min(side * 0.22, (best.w * 0.86) / (Math.max(c.word.length, 4) * 0.66));
    c.el.querySelector(".word").style.fontSize = `${size}px`;
  });
}

/* ---------- VOCE ---------- */

function speak(text, lang) {
  const synth = window.speechSynthesis;
  if (!sound || !synth) return;
  const code = lang === "es" ? "es-ES" : "en-US";
  const voices = synth.getVoices();
  const voice = voices.find(v => v.lang.replace("_", "-") === code)
             || voices.find(v => v.lang.startsWith(lang));
  // meglio il silenzio che una pronuncia nella lingua sbagliata
  if (voices.length && !voice) return;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = code;
  if (voice) u.voice = voice;
  u.rate = 0.85;
  synth.speak(u);
}

/* ---------- PULSANTI ---------- */

$("btnStart").addEventListener("click", startGame);
$("btnRestart").addEventListener("click", startGame);
$("btnAgain").addEventListener("click", startGame);
$("btnMenu").addEventListener("click", showMenu);
$("btnEndMenu").addEventListener("click", showMenu);
$("match").addEventListener("click", hideMatch);

$("btnSound").addEventListener("click", () => {
  sound = !sound;
  $("btnSound").textContent = sound ? "🔊 Voce" : "🔇 Voce";
  $("btnSound").setAttribute("aria-pressed", sound);
  if (!sound) window.speechSynthesis?.cancel();
});

$("btnFull").addEventListener("click", () => {
  if (document.fullscreenElement) document.exitFullscreen();
  else document.documentElement.requestFullscreen?.();
});

window.addEventListener("resize", layout);
new ResizeObserver(layout).observe($("boardArea"));
window.speechSynthesis?.getVoices(); // carica le voci in anticipo

buildMenu();
