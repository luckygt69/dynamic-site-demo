const PIECES = [
  {
    id: 'winter-chills',
    title: 'Winter Chills',
    category: 'short-story',
    categoryLabel: 'Short Story',
    date: 'Dec 2026',
    order: 4,
    readMin: 3,
    color: 'var(--primary)',
    url: 'https://my-site-thinkers7.vercel.app/essays/winter-chills.html',
    summary: 'A boy sets out to savour the winter cold without a sweater, only to be drawn back to the warmth of a bonfire.',
    paragraphs: [
      '“No, Mom, I don’t want to wear a sweater. I want the chills. I want to shiver uncontrollably, all the while trying not to. I want to feel the pressure build up in my chest while chilled air runs through my nostrils,” said the boy to his mother — a boy who will start to be called a young man in the upcoming years.',
      'He has just realised he never actually remembers how cold it gets in winter, as he is used to dressing himself in the warmest of clothes even before the days start to shorten.',
      'But today, he notices the chill breeze blowing past him as though a flock of white pigeons had flown past, carrying words of hope and affection to someone of a great deal of importance.',
      'As in winter, nothing relaxes you quite like a bonfire.'
    ]
  },
  {
    id: 'the-last-prima-ballerina',
    title: 'The Last Prima Ballerina',
    category: 'short-story',
    categoryLabel: 'Short Story',
    date: 'Dec 2026',
    order: 3,
    readMin: 2,
    color: 'var(--rose)',
    url: 'https://my-site-thinkers7.vercel.app/essays/the-last-prima-ballerina.html',
    summary: 'A monologue from a prima ballerina trembling backstage, torn between the weight of judgement and her love for the stage.',
    paragraphs: [
      'Everything is ready, the stage is set, the audience cheering as there isn’t much time left for their favourite performer to come on stage.',
      '“I have never felt like this in my whole career, as I rose through the ranks from corps de ballet to prima ballerina. This easy climb could also be attributed to there not being anyone competent enough, but with this fall, it feels as though I’ve fallen through rock bottom and am somehow still going.”',
      '“All of them knew about it, and they knew it was going to affect the performance, and it was not like it was over for me forever, and I would’ve come back with my place still unoccupied.”'
    ]
  },
  {
    id: 'soliloquies',
    title: 'Soliloquies by Saint Augustine',
    category: 'philosophy',
    categoryLabel: 'Philosophy · Book Review',
    date: 'Dec 2026',
    order: 2,
    readMin: 3,
    color: 'var(--sage)',
    url: 'https://my-site-thinkers7.vercel.app/essays/soliloquies.html',
    summary: 'A brief review and teaser of Augustine’s dialogues with Reason on God, the soul, falsity, and eternal truth.',
    paragraphs: [
      'St. Augustine, Bishop of Hippo, lived from 354 to 430 AD. He was born into an African family, where his father was a pagan and his mother a Christian devotee. During his early life, Augustine was not very saintlike, and it was only around age 31, in 386 AD, that he became a Christian.',
      'The Soliloquies was written when Augustine was 33 years old — while he was on vacation with his mother and some close friends. He was sick and needed to recover, so he used the time to philosophise with them.',
      'Both volumes consist of a dialogue between Augustine and Reason as they go back and forth, with Reason providing Augustine answers using the “Socratic method.”'
    ]
  },
  {
    id: 'my-view-on-metaphysics',
    title: 'My View on Metaphysics and Other Things',
    category: 'philosophy',
    categoryLabel: 'Philosophy',
    date: 'Dec 2026',
    order: 1,
    readMin: 5,
    color: 'var(--accent)',
    url: 'https://my-site-thinkers7.vercel.app/essays/my-view-on-metaphysics.html',
    summary: 'Thoughts on pre-Socratic questions, misplaced anger, and letting go of what you can’t control.',
    paragraphs: [
      'So to provide a starting point, the metaphysics I am talking about is the “what is everything, what is it made up of, how do things behave to change” — basically the matters which the pre-Socratics were mostly concerned with.',
      'In this day and age of modern science, thinking about what everything is made up of and searching for answers to the questions about the basic properties of things around you on your own is not sensible, as using modern science we can answer every question about everything which we are surrounded with or will ever be in our life.',
      'Why does plastic turn white upon bending — questions once purely philosophical now sit inside physics and chemistry textbooks, leaving room for deeper questions about how we live.'
    ]
  }
];

const BOOKS = [
  { title: 'A History of Western Philosophy', author: 'C. Stephen Evans', status: 'reading-now', label: 'Reading Now', color: 'var(--primary)', note: 'From the Pre-Socratics to Postmodernism' },
  { title: 'White Nights', author: 'Fyodor Dostoevsky', status: 'finished', label: 'Finished', color: 'var(--sage)', note: 'Dreamers, solitude, St. Petersburg' },
  { title: 'The Metamorphosis and Other Stories', author: 'Franz Kafka', status: 'finished', label: 'Finished', color: 'var(--sage)', note: 'Schocken Kafka Library edition' },
  { title: 'Soliloquies', author: 'Saint Augustine', status: 'finished', label: 'Finished', color: 'var(--sage)', note: 'Reviewed on the writing page' },
  { title: 'The Last Days of Socrates', author: 'Plato', status: 'want-to-read', label: 'Want to Read', color: 'var(--accent)', note: 'Euthyphro, Apology, Crito, Phaedo' },
  { title: 'Meditations', author: 'Marcus Aurelius', status: 'want-to-read', label: 'Want to Read', color: 'var(--accent)', note: 'Stoic private journal' },
  { title: 'The Stranger', author: 'Albert Camus', status: 'want-to-read', label: 'Want to Read', color: 'var(--accent)', note: 'Absurdism & indifference' },
  { title: 'Notes from Underground', author: 'Fyodor Dostoevsky', status: 'want-to-read', label: 'Want to Read', color: 'var(--accent)', note: 'Psychological rebellion' },
  { title: 'The Problems of Philosophy', author: 'Bertrand Russell', status: 'want-to-read', label: 'Want to Read', color: 'var(--accent)', note: 'Epistemology & appearance' }
];

const THINKERS = [
  { name: 'Pre-Socratics', era: '6th c. BC', x: 60, q: 'What is everything made of, and how does anything change?', shelf: 'Active in Essay', color: 'var(--accent)' },
  { name: 'Plato', era: '427–347 BC', x: 164, q: 'How do we live an examined life even under condemnation?', shelf: 'Shelf: Want to Read', color: 'var(--accent)' },
  { name: 'Marcus Aurelius', era: '121–180 AD', x: 268, q: 'How do we stay steady amid what we cannot control?', shelf: 'Shelf: Want to Read', color: 'var(--rose)' },
  { name: 'Saint Augustine', era: '354–430 AD', x: 372, q: 'Dialogues with Reason on God, the soul, falsity, and eternal truth.', shelf: 'Shelf: Finished', color: 'var(--primary)' },
  { name: 'Dostoevsky', era: '1821–1881', x: 476, q: 'What survives inside loneliness, pride, and longing?', shelf: 'Shelf: Finished', color: 'var(--sage)' },
  { name: 'Kafka & Camus', era: '20th c.', x: 580, q: 'How does meaning hold up inside an absurd or alien world?', shelf: 'Shelf: Mixed', color: 'var(--sage)' }
];

const CHORDS = {
  Cmaj9: { freqs: [261.63, 329.63, 392.00, 493.88, 587.33], label: '261 Hz' },
  Am9:   { freqs: [220.00, 261.63, 329.63, 392.00, 493.88], label: '220 Hz' },
  Fmaj7: { freqs: [174.61, 220.00, 261.63, 329.63, 440.00], label: '175 Hz' },
  G13:   { freqs: [196.00, 246.94, 349.23, 392.00, 440.00], label: '196 Hz' }
};

// Theme toggle
const root = document.documentElement;
const themeBtn = document.getElementById('theme-btn');
const themeIcon = document.getElementById('theme-icon');
const themeLabel = document.getElementById('theme-label');

function cssVar(name) {
  return getComputedStyle(root).getPropertyValue(name).trim() || '#d8a962';
}

let palette = {};
function refreshPalette() {
  palette = {
    primary: cssVar('--primary'),
    accent: cssVar('--accent'),
    sage: cssVar('--sage'),
    rose: cssVar('--rose'),
    border: cssVar('--border')
  };
}

function setTheme(theme) {
  root.dataset.theme = theme;
  try { localStorage.setItem('demo-theme', theme); } catch (e) {}
  themeIcon.textContent = theme === 'dark' ? '☀' : '☾';
  themeLabel.textContent = theme === 'dark' ? 'Light' : 'Dark';
  refreshPalette();
}

const savedTheme = (() => { try { return localStorage.getItem('demo-theme'); } catch (e) { return null; } })();
setTheme(savedTheme === 'light' ? 'light' : 'dark');
themeBtn.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));

// Clock & countdown
function updateClock() {
  const now = new Date();
  document.getElementById('nav-clock').textContent = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  }).format(now).toUpperCase() + ' IST';
  document.getElementById('live-date').textContent = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: 'numeric',
    month: 'short'
  }).format(now) + ' · IST';
  const jee = new Date('2028-01-24T09:00:00+05:30');
  document.getElementById('jee-countdown').textContent = Math.max(0, Math.ceil((jee - now) / 86400000)) + ' days';
}
updateClock();
setInterval(updateClock, 15000);

// Scroll progress
const progressBar = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = (max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0) + '%';
}, { passive: true });

// Hero rotating word
const heroWords = ['prose', 'philosophy', 'soundwaves', 'stories', 'wonder'];
let wordIdx = 0;
const heroWordEl = document.getElementById('hero-word');
setInterval(() => {
  heroWordEl.classList.add('out');
  setTimeout(() => {
    wordIdx = (wordIdx + 1) % heroWords.length;
    heroWordEl.textContent = heroWords[wordIdx];
    heroWordEl.classList.remove('out');
  }, 360);
}, 3200);

// Spotlight cursor tracking
document.addEventListener('pointermove', (e) => {
  document.querySelectorAll('.spot-card').forEach(card => {
    const r = card.getBoundingClientRect();
    if (e.clientX >= r.left - 80 && e.clientX <= r.right + 80 && e.clientY >= r.top - 80 && e.clientY <= r.bottom + 80) {
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }
  });
}, { passive: true });

// Reveal observer
const io = new IntersectionObserver((entries) => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      en.target.classList.add('in');
      io.unobserve(en.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Web Audio ambient synth
let audioCtx = null;
let masterGain = null;
let analyser = null;
let filterNode = null;
let activeOscs = [];
let activeChord = null;
let audioEnergy = 0;

function ensureAudio() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AC();
    filterNode = audioCtx.createBiquadFilter();
    filterNode.type = 'lowpass';
    filterNode.frequency.value = 1120;
    filterNode.Q.value = 0.7;

    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.0001;

    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 128;

    filterNode.connect(masterGain);
    masterGain.connect(analyser);
    analyser.connect(audioCtx.destination);
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
}

function stopChord() {
  activeChord = null;
  if (audioCtx && masterGain) {
    const now = audioCtx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setTargetAtTime(0.0001, now, 0.25);
  }
  const old = activeOscs;
  activeOscs = [];
  setTimeout(() => old.forEach(o => { try { o.stop(); o.disconnect(); } catch (e) {} }), 700);
  syncAudioUI();
}

function playChord(name) {
  if (activeChord === name) { stopChord(); return; }
  ensureAudio();
  const old = activeOscs;
  activeOscs = [];
  setTimeout(() => old.forEach(o => { try { o.stop(); o.disconnect(); } catch (e) {} }), 250);

  const now = audioCtx.currentTime;
  CHORDS[name].freqs.forEach((f, i) => {
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = i % 2 === 0 ? 'sine' : 'triangle';
    osc.frequency.value = f;
    osc.detune.value = (i - 2) * 3.5;
    g.gain.value = i === 0 ? 0.22 : 0.12;
    osc.connect(g);
    g.connect(filterNode);
    osc.start(now);
    activeOscs.push(osc);
  });
  masterGain.gain.cancelScheduledValues(now);
  masterGain.gain.setTargetAtTime(0.24, now, 0.35);
  activeChord = name;
  syncAudioUI();
}

function syncAudioUI() {
  document.getElementById('audio-quick-btn').setAttribute('aria-pressed', activeChord ? 'true' : 'false');
  document.getElementById('audio-quick-label').textContent = activeChord || 'Sound';
  document.getElementById('chord-status').textContent = activeChord || 'Idle';
  document.getElementById('chord-hz').textContent = activeChord ? CHORDS[activeChord].label : '0 Hz';
  document.querySelectorAll('.chord-btn').forEach(b => b.classList.toggle('active', b.dataset.chord === activeChord));
}

document.querySelectorAll('.chord-btn').forEach(b => b.addEventListener('click', () => playChord(b.dataset.chord)));
document.getElementById('audio-stop-btn').addEventListener('click', stopChord);
document.getElementById('audio-quick-btn').addEventListener('click', () => activeChord ? stopChord() : playChord('Cmaj9'));

// Canvases
const heroCanvas = document.getElementById('hero-canvas');
const heroCtx = heroCanvas.getContext('2d');
const scopeCanvas = document.getElementById('scope-canvas');
const scopeCtx = scopeCanvas.getContext('2d');

let canvasMode = 'harmonics';
const mouse = { x: 0.56, y: 0.42, active: false };
let t = 0;

const MODE_CAPTIONS = {
  harmonics: 'Harmonics — standing waves that bend toward your pointer and pulse with audio.',
  constellation: 'Constellation — drifting ink nodes linked by gravity and proximity.',
  orbits: 'Orbits — harmonic ellipses echoing physics, tempo, and stillness.'
};

const particles = Array.from({ length: 50 }, () => ({
  x: Math.random(),
  y: Math.random(),
  vx: (Math.random() - 0.5) * 0.0009,
  vy: (Math.random() - 0.5) * 0.0009,
  r: 1.5 + Math.random() * 2.3
}));

document.querySelectorAll('.seg-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    canvasMode = btn.dataset.mode;
    document.getElementById('mode-caption').textContent = MODE_CAPTIONS[canvasMode];
    document.querySelectorAll('.seg-btn').forEach(b => b.classList.toggle('active', b === btn));
  });
});

heroCanvas.addEventListener('pointermove', (e) => {
  const r = heroCanvas.getBoundingClientRect();
  mouse.x = (e.clientX - r.left) / r.width;
  mouse.y = (e.clientY - r.top) / r.height;
  mouse.active = true;
});
heroCanvas.addEventListener('pointerleave', () => { mouse.active = false; });

function resizeCanvas(c) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = c.clientWidth || 300;
  const h = c.clientHeight || 100;
  if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) {
    c.width = Math.round(w * dpr);
    c.height = Math.round(h * dpr);
  }
  return { w, h, dpr };
}

const waveBuf = new Uint8Array(64);
const eqBars = document.querySelectorAll('#eq-bars span');

function draw() {
  t += 0.012;
  if (analyser && activeChord) {
    analyser.getByteTimeDomainData(waveBuf);
    let sum = 0;
    for (let i = 0; i < waveBuf.length; i++) sum += Math.abs(waveBuf[i] - 128);
    audioEnergy = Math.min(1, (sum / waveBuf.length) / 22);
  } else {
    audioEnergy *= 0.92;
  }

  eqBars.forEach((b, i) => {
    b.style.height = (activeChord ? (4 + Math.abs(Math.sin(t * 5 + i * 1.4)) * 8) : [4, 8, 5][i]).toFixed(1) + 'px';
  });

  const { w, h, dpr } = resizeCanvas(heroCanvas);
  heroCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  heroCtx.clearRect(0, 0, w, h);

  if (canvasMode === 'harmonics') {
    const colors = [palette.primary, palette.accent, palette.sage, palette.rose];
    for (let l = 0; l < 6; l++) {
      heroCtx.beginPath();
      heroCtx.lineWidth = l === 0 ? 2.1 : 1.25;
      heroCtx.globalAlpha = 0.2 + (6 - l) * 0.08 + audioEnergy * 0.22;
      heroCtx.strokeStyle = colors[l % colors.length];
      for (let x = 0; x <= w; x += 8) {
        const nx = x / w;
        const dist = Math.exp(-Math.pow((nx - mouse.x) * 3.6, 2));
        const pull = mouse.active ? (mouse.y - 0.5) * 95 * dist : 0;
        const amp = 24 + l * 7.5 + audioEnergy * 36;
        const y = h * (0.28 + l * 0.05) + Math.sin(nx * (4.1 + l * 0.65) + t * (1 + l * 0.17)) * amp + pull * (0.5 + l * 0.08);
        if (x === 0) heroCtx.moveTo(x, y);
        else heroCtx.lineTo(x, y);
      }
      heroCtx.stroke();
    }
    heroCtx.globalAlpha = 1;
  } else if (canvasMode === 'constellation') {
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > 1) p.vx *= -1;
      if (p.y < 0 || p.y > 1) p.vy *= -1;
      if (mouse.active) {
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const d = Math.hypot(dx, dy);
        if (d < 0.24 && d > 0.02) {
          p.x += dx * 0.004;
          p.y += dy * 0.004;
        }
      }
    });
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i], b = particles[j];
        const dist = Math.hypot((a.x - b.x) * w, (a.y - b.y) * h);
        if (dist < 138) {
          heroCtx.strokeStyle = palette.primary;
          heroCtx.globalAlpha = (1 - dist / 138) * 0.34;
          heroCtx.lineWidth = 1;
          heroCtx.beginPath();
          heroCtx.moveTo(a.x * w, a.y * h);
          heroCtx.lineTo(b.x * w, b.y * h);
          heroCtx.stroke();
        }
      }
      const p = particles[i];
      heroCtx.fillStyle = i % 3 === 0 ? palette.accent : palette.primary;
      heroCtx.globalAlpha = 0.65 + audioEnergy * 0.25;
      heroCtx.beginPath();
      heroCtx.arc(p.x * w, p.y * h, p.r + audioEnergy * 1.6, 0, Math.PI * 2);
      heroCtx.fill();
    }
    heroCtx.globalAlpha = 1;
  } else {
    const cx = w * (0.68 + (mouse.x - 0.5) * 0.1);
    const cy = h * (0.42 + (mouse.y - 0.5) * 0.08);
    for (let r = 1; r <= 5; r++) {
      const rx = r * Math.min(w, h) * 0.118 + audioEnergy * r * 6;
      const ry = rx * (0.48 + r * 0.04);
      heroCtx.save();
      heroCtx.translate(cx, cy);
      heroCtx.rotate(-0.2 + r * 0.08 + Math.sin(t * 0.3) * 0.05);
      heroCtx.strokeStyle = r % 2 === 0 ? palette.accent : palette.primary;
      heroCtx.globalAlpha = 0.3 + (5 - r) * 0.06;
      heroCtx.lineWidth = 1.3;
      heroCtx.beginPath();
      heroCtx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      heroCtx.stroke();
      const ang = t * (1.15 - r * 0.14) + r * 1.5;
      heroCtx.globalAlpha = 0.9;
      heroCtx.fillStyle = r % 2 === 0 ? palette.rose : palette.primary;
      heroCtx.beginPath();
      heroCtx.arc(Math.cos(ang) * rx, Math.sin(ang) * ry, 3.4 + audioEnergy * 2, 0, Math.PI * 2);
      heroCtx.fill();
      heroCtx.restore();
    }
    heroCtx.globalAlpha = 1;
  }

  // Oscilloscope
  const sc = resizeCanvas(scopeCanvas);
  scopeCtx.setTransform(sc.dpr, 0, 0, sc.dpr, 0, 0);
  scopeCtx.clearRect(0, 0, sc.w, sc.h);
  scopeCtx.strokeStyle = activeChord ? palette.primary : palette.border;
  scopeCtx.lineWidth = 2;
  scopeCtx.beginPath();
  for (let x = 0; x <= sc.w; x += 4) {
    const idx = Math.floor((x / sc.w) * (waveBuf.length - 1));
    const val = activeChord ? (waveBuf[idx] - 128) / 128 : Math.sin(x * 0.045 + t * 2) * 0.08;
    const y = sc.h / 2 + val * (sc.h * 0.85);
    if (x === 0) scopeCtx.moveTo(x, y);
    else scopeCtx.lineTo(x, y);
  }
  scopeCtx.stroke();

  requestAnimationFrame(draw);
}
requestAnimationFrame(draw);

// Focus timer
let totalSec = 25 * 60;
let remainSec = totalSec;
let timerId = null;
const RING_CIRC = 326.73;

function renderTimer() {
  const m = String(Math.floor(remainSec / 60)).padStart(2, '0');
  const s = String(remainSec % 60).padStart(2, '0');
  document.getElementById('timer-display').textContent = m + ':' + s;
  const pct = totalSec > 0 ? (totalSec - remainSec) / totalSec : 0;
  document.getElementById('timer-ring').setAttribute('stroke-dashoffset', (RING_CIRC * pct).toFixed(2));
}

function setPreset(mins) {
  clearInterval(timerId);
  timerId = null;
  totalSec = mins * 60;
  remainSec = totalSec;
  document.getElementById('timer-toggle').textContent = 'Start Session';
  document.getElementById('timer-label').textContent = 'Ready';
  document.querySelectorAll('.preset-btn').forEach(b => b.classList.toggle('active', Number(b.dataset.mins) === mins));
  renderTimer();
}

document.querySelectorAll('.preset-btn').forEach(b => b.addEventListener('click', () => setPreset(Number(b.dataset.mins))));
document.getElementById('timer-toggle').addEventListener('click', () => {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
    document.getElementById('timer-toggle').textContent = 'Resume';
    document.getElementById('timer-label').textContent = 'Paused';
  } else {
    if (remainSec <= 0) remainSec = totalSec;
    document.getElementById('timer-toggle').textContent = 'Pause';
    document.getElementById('timer-label').textContent = 'Focusing';
    timerId = setInterval(() => {
      remainSec = Math.max(0, remainSec - 1);
      renderTimer();
      if (remainSec === 0) {
        clearInterval(timerId);
        timerId = null;
        document.getElementById('timer-toggle').textContent = 'Start Again';
        document.getElementById('timer-label').textContent = 'Done';
      }
    }, 1000);
  }
});
document.getElementById('timer-reset').addEventListener('click', () => setPreset(Math.round(totalSec / 60)));
setPreset(25);

// Philosophy compass
const SVG_NS = 'http://www.w3.org/2000/svg';
const nodesGroup = document.getElementById('compass-nodes');
let selectedThinker = 3;

function renderCompass() {
  nodesGroup.innerHTML = '';
  THINKERS.forEach((th, idx) => {
    const g = document.createElementNS(SVG_NS, 'g');
    g.setAttribute('class', 'node-btn');
    g.setAttribute('transform', `translate(${th.x}, 82)`);
    const isOn = idx === selectedThinker;

    if (isOn) {
      const halo = document.createElementNS(SVG_NS, 'circle');
      halo.setAttribute('r', '22');
      halo.setAttribute('fill', th.color);
      halo.setAttribute('opacity', '0.2');
      g.appendChild(halo);
    }

    const c = document.createElementNS(SVG_NS, 'circle');
    c.setAttribute('r', isOn ? '11' : '8');
    c.setAttribute('fill', isOn ? th.color : 'var(--card-solid)');
    c.setAttribute('stroke', th.color);
    c.setAttribute('stroke-width', '2.5');
    g.appendChild(c);

    const lbl = document.createElementNS(SVG_NS, 'text');
    lbl.setAttribute('y', idx % 2 === 0 ? '-24' : '34');
    lbl.setAttribute('text-anchor', 'middle');
    lbl.setAttribute('font-size', '12');
    lbl.setAttribute('font-weight', isOn ? '600' : '400');
    lbl.setAttribute('fill', isOn ? 'var(--fg)' : 'var(--muted)');
    lbl.textContent = th.name;
    g.appendChild(lbl);

    const era = document.createElementNS(SVG_NS, 'text');
    era.setAttribute('y', idx % 2 === 0 ? '-40' : '50');
    era.setAttribute('text-anchor', 'middle');
    era.setAttribute('font-size', '11');
    era.setAttribute('fill', 'var(--subtle)');
    era.textContent = th.era;
    g.appendChild(era);

    g.addEventListener('click', () => { selectedThinker = idx; renderCompass(); });
    nodesGroup.appendChild(g);
  });
  const active = THINKERS[selectedThinker];
  document.getElementById('thinker-name').textContent = active.name;
  document.getElementById('thinker-era').textContent = active.era;
  document.getElementById('thinker-question').textContent = active.q;
  document.getElementById('thinker-shelf').textContent = active.shelf;
}
renderCompass();

// Writing archive + 3D tilt
let wFilter = 'all';
let wSearch = '';
let wSort = 'newest';
let currentFiltered = [...PIECES];

function renderWriting() {
  const grid = document.getElementById('writing-grid');
  const empty = document.getElementById('writing-empty');
  document.querySelectorAll('.wfilter-btn').forEach(b => b.classList.toggle('active', b.dataset.wfilter === wFilter));

  currentFiltered = PIECES.filter(p => {
    if (wFilter !== 'all' && p.category !== wFilter) return false;
    if (wSearch && !(p.title + ' ' + p.summary + ' ' + p.categoryLabel).toLowerCase().includes(wSearch)) return false;
    return true;
  }).sort((a, b) => {
    if (wSort === 'shortest') return a.readMin - b.readMin;
    if (wSort === 'longest') return b.readMin - a.readMin;
    return b.order - a.order;
  });

  grid.innerHTML = '';
  empty.style.display = currentFiltered.length ? 'none' : 'block';

  currentFiltered.forEach((p, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'spot-card essay-card';
    btn.innerHTML = `
      <div>
        <div class="essay-meta-row">
          <span class="cat-badge" style="color:${p.color};">${p.categoryLabel}</span>
          <span class="mono-stat" style="color:var(--subtle);">${p.date} · ${p.readMin}m</span>
        </div>
        <h3>${p.title}</h3>
        <p>${p.summary}</p>
      </div>
      <div class="essay-cta">
        <span>Read excerpt</span>
        <span aria-hidden="true">→</span>
      </div>
    `;
    btn.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = btn.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      btn.style.transform = `perspective(900px) rotateX(${(-py * 5.5).toFixed(2)}deg) rotateY(${(px * 6.5).toFixed(2)}deg) translateY(-4px)`;
    });
    btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
    btn.addEventListener('click', () => openDrawer(idx));
    grid.appendChild(btn);
  });
}

document.querySelectorAll('.wfilter-btn').forEach(b => b.addEventListener('click', () => { wFilter = b.dataset.wfilter; renderWriting(); }));
document.getElementById('writing-search').addEventListener('input', (e) => { wSearch = e.target.value.trim().toLowerCase(); renderWriting(); });
document.getElementById('writing-sort').addEventListener('change', (e) => { wSort = e.target.value; renderWriting(); });
renderWriting();

// Reader drawer
const backdrop = document.getElementById('reader-backdrop');
const drawerScroll = document.getElementById('drawer-scroll');
let drawerIdx = 0;
let fontSize = 19;

function openDrawer(idx) {
  drawerIdx = idx;
  const p = currentFiltered[drawerIdx];
  if (!p) return;
  document.getElementById('drawer-meta').textContent = `${p.categoryLabel} · ${p.date} · ${p.readMin} min read`;
  document.getElementById('drawer-title').textContent = p.title;
  document.getElementById('drawer-summary').textContent = p.summary;
  document.getElementById('drawer-body').innerHTML = p.paragraphs.map(s => `<p>${s}</p>`).join('');
  document.getElementById('drawer-body').style.fontSize = fontSize + 'px';
  document.getElementById('drawer-url').href = p.url;
  document.getElementById('drawer-index').textContent = `${drawerIdx + 1} / ${currentFiltered.length}`;
  drawerScroll.scrollTop = 0;
  document.getElementById('drawer-progress').style.width = '0%';
  backdrop.classList.add('open');
}

function closeDrawer() { backdrop.classList.remove('open'); }
document.getElementById('drawer-close').addEventListener('click', closeDrawer);
backdrop.addEventListener('click', (e) => { if (e.target === backdrop) closeDrawer(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDrawer(); });
document.getElementById('font-inc').addEventListener('click', () => {
  fontSize = Math.min(25, fontSize + 1);
  document.getElementById('drawer-body').style.fontSize = fontSize + 'px';
});
document.getElementById('font-dec').addEventListener('click', () => {
  fontSize = Math.max(15, fontSize - 1);
  document.getElementById('drawer-body').style.fontSize = fontSize + 'px';
});
document.getElementById('drawer-prev').addEventListener('click', () => openDrawer((drawerIdx - 1 + currentFiltered.length) % currentFiltered.length));
document.getElementById('drawer-next').addEventListener('click', () => openDrawer((drawerIdx + 1) % currentFiltered.length));
drawerScroll.addEventListener('scroll', () => {
  const max = drawerScroll.scrollHeight - drawerScroll.clientHeight;
  document.getElementById('drawer-progress').style.width = (max > 0 ? Math.min(100, (drawerScroll.scrollTop / max) * 100) : 100) + '%';
});

// Reading shelf
let bFilter = 'all';
function renderBooks() {
  document.querySelectorAll('.bfilter-btn').forEach(b => b.classList.toggle('active', b.dataset.bfilter === bFilter));
  const items = bFilter === 'all' ? BOOKS : BOOKS.filter(b => b.status === bFilter);
  document.getElementById('book-grid').innerHTML = items.map(b => `
    <article class="spot-card book-card">
      <div class="book-spine" style="background:${b.color};"></div>
      <div class="book-body">
        <div>
          <span class="book-status" style="color:${b.color};">${b.label}</span>
          <h3 class="book-title">${b.title}</h3>
          <p class="book-author">by ${b.author}</p>
        </div>
        <p class="book-note">${b.note}</p>
      </div>
    </article>
  `).join('');
}
document.querySelectorAll('.bfilter-btn').forEach(b => b.addEventListener('click', () => { bFilter = b.dataset.bfilter; renderBooks(); }));
renderBooks();
