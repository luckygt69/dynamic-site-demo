(() => {
  const DATA = window.HOME_DATA;
  const STORE_KEY = 'lakshya-home-demo-v1';
  const STAGES = ['Not Started', 'Theory Done', 'PYQs Done', 'Strong'];
  const STAGE_SCORE = [0, 0.35, 0.72, 1];
  const JEE_TARGET = new Date('2028-01-24T09:00:00+05:30');

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const root = document.documentElement;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return {
      atmo: autoAtmoFromIST(),
      bgMode: 'harmonics',
      rainVisual: false,
      todayMins: 95,
      streak: 4,
      syllabus: structuredClone(DATA.defaultSyllabus),
      plan: structuredClone(DATA.defaultPlan),
      mocks: structuredClone(DATA.defaultMocks),
      activeChapterId: 'p-nlm',
      lastQuit: null,
      guruMode: 'plan',
      chat: [],
      apiKey: ''
    };
  }

  function autoAtmoFromIST() {
    const h = Number(new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', hour12: false }).format(new Date()));
    if (h >= 6 && h < 12) return 'morning';
    if (h >= 17 && h < 20) return 'dusk';
    return 'midnight';
  }

  function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  const state = loadState();
  if (!state.chat.length) state.chat = [{ role: 'guru', text: '', html: null }];

  // Toast helper
  let toastTimer = null;
  function toast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
  }

  // Room navigation
  let currentRoom = 'home';
  function goRoom(name) {
    if (!['home', 'desk', 'guru', 'writing', 'reading'].includes(name)) return;
    currentRoom = name;
    document.querySelectorAll('.room').forEach(r => r.classList.toggle('active', r.id === 'room-' + name));
    document.querySelectorAll('[data-go]').forEach(el => {
      if (el.classList.contains('room-tab') || el.classList.contains('dock-btn')) {
        el.classList.toggle('active', el.dataset.go === name);
      }
    });
    if (name === 'guru') renderGuruContext();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  document.querySelectorAll('[data-go]').forEach(el => {
    el.addEventListener('click', () => goRoom(el.dataset.go));
  });

  // Palette helper
  function cssVar(n) { return getComputedStyle(root).getPropertyValue(n).trim() || '#e2ae60'; }
  let palette = {};
  function refreshPalette() {
    palette = {
      a1: cssVar('--accent-1'),
      a2: cssVar('--accent-2'),
      sage: cssVar('--sage'),
      rose: cssVar('--rose'),
      fg: cssVar('--fg'),
      border: cssVar('--border')
    };
  }

  function setAtmo(atmo, silent = false) {
    state.atmo = atmo;
    root.dataset.atmo = atmo;
    document.querySelectorAll('.atmo-btn').forEach(b => b.classList.toggle('active', b.dataset.atmo === atmo));
    if (atmo === 'monsoon' && !state.rainVisual) {
      state.rainVisual = true;
      syncRainUI();
    }
    refreshPalette();
    saveState();
    if (!silent) toast('Lighting shifted · ' + atmo[0].toUpperCase() + atmo.slice(1));
  }
  document.querySelectorAll('.atmo-btn').forEach(b => b.addEventListener('click', () => setAtmo(b.dataset.atmo)));

  // Clock & greeting
  function getISTHour() {
    return Number(new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', hour12: false }).format(new Date()));
  }
  function updateClock() {
    const now = new Date();
    const h = getISTHour();
    const ist = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: true }).format(now).toUpperCase();
    $('nav-clock').textContent = ist + ' IST';
    const greet = h >= 5 && h < 12 ? 'Good morning,' : h >= 12 && h < 17 ? 'Good afternoon,' : h >= 17 && h < 22 ? 'Good evening,' : 'Still up,';
    $('greeting-line').textContent = greet;
    const days = Math.max(0, Math.ceil((JEE_TARGET - now) / 86400000));
    $('home-jee-days').textContent = days;
  }
  updateClock();
  setInterval(updateClock, 15000);

  // Rotating hero phrase
  const phrases = ['deep focus', 'prose & wonder', 'quiet discipline', 'late-night chords', 'metaphysics'];
  let pIdx = 0;
  setInterval(() => {
    const el = $('hero-word');
    el.classList.add('out');
    setTimeout(() => {
      pIdx = (pIdx + 1) % phrases.length;
      el.textContent = phrases[pIdx];
      el.classList.remove('out');
    }, 340);
  }, 3400);

  // Cursor halo & card spotlights
  const halo = $('cursor-halo');
  document.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse') {
      halo.style.left = e.clientX + 'px';
      halo.style.top = e.clientY + 'px';
      halo.style.opacity = '1';
    }
    document.querySelectorAll('.gcard').forEach(card => {
      const r = card.getBoundingClientRect();
      if (e.clientX >= r.left - 80 && e.clientX <= r.right + 80 && e.clientY >= r.top - 80 && e.clientY <= r.bottom + 80) {
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      }
    });
  }, { passive: true });
  document.addEventListener('pointerleave', () => { halo.style.opacity = '0'; });

  // 3D tilt helper
  function bindTilt(el) {
    el.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg) translateY(-3px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  }
  document.querySelectorAll('.tilt-card').forEach(bindTilt);

  // ---------------- Web Audio Deck (Chords + Procedural Rain + Chime) ----------------
  let audioCtx = null, masterGain = null, chordGain = null, rainGain = null, analyser = null, chordFilter = null;
  let chordOscs = [], rainSrc = null, activeChord = null, audioEnergy = 0;

  function ensureAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AC();
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 128;
      masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.85;
      masterGain.connect(analyser);
      analyser.connect(audioCtx.destination);

      chordFilter = audioCtx.createBiquadFilter();
      chordFilter.type = 'lowpass';
      chordFilter.frequency.value = 1080;
      chordGain = audioCtx.createGain();
      chordGain.gain.value = 0.0001;
      chordFilter.connect(chordGain);
      chordGain.connect(masterGain);

      rainGain = audioCtx.createGain();
      rainGain.gain.value = 0.0001;
      const bufSize = audioCtx.sampleRate * 2;
      const noiseBuf = audioCtx.createBuffer(1, bufSize, audioCtx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.04 * white) / 1.04;
        lastOut = data[i];
        data[i] *= 2.4;
      }
      const lp = audioCtx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 920;
      const hp = audioCtx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 180;
      rainSrc = audioCtx.createBufferSource();
      rainSrc.buffer = noiseBuf;
      rainSrc.loop = true;
      rainSrc.connect(hp);
      hp.connect(lp);
      lp.connect(rainGain);
      rainGain.connect(masterGain);
      rainSrc.start();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
  }

  function playChime() {
    if (!audioCtx || audioCtx.state !== 'running') return;
    const now = audioCtx.currentTime;
    [523.25, 659.25, 783.99].forEach((f, idx) => {
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = 'sine';
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, now + idx * 0.07);
      g.gain.exponentialRampToValueAtTime(0.08, now + idx * 0.07 + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.07 + 1.1);
      o.connect(g);
      g.connect(masterGain);
      o.start(now + idx * 0.07);
      o.stop(now + idx * 0.07 + 1.2);
    });
  }

  function setRainVolume(pct) {
    ensureAudio();
    const vol = (pct / 100) * 0.36;
    rainGain.gain.setTargetAtTime(Math.max(0.0001, vol), audioCtx.currentTime, 0.25);
    $('rain-vol').value = pct;
    state.rainVisual = pct > 0;
    syncRainUI();
    syncSoundHeader();
  }

  function playChord(name) {
    if (activeChord === name) { stopChord(); return; }
    ensureAudio();
    const old = chordOscs;
    chordOscs = [];
    setTimeout(() => old.forEach(o => { try { o.stop(); o.disconnect(); } catch (e) {} }), 280);
    const now = audioCtx.currentTime;
    DATA.chords[name].freqs.forEach((f, i) => {
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = i % 2 === 0 ? 'sine' : 'triangle';
      o.frequency.value = f;
      o.detune.value = (i - 2) * 3.5;
      g.gain.value = i === 0 ? 0.22 : 0.12;
      o.connect(g);
      g.connect(chordFilter);
      o.start(now);
      chordOscs.push(o);
    });
    const vol = (Number($('chord-vol').value) / 100) * 0.32;
    chordGain.gain.setTargetAtTime(Math.max(0.0001, vol), now, 0.35);
    activeChord = name;
    syncSoundHeader();
  }

  function stopChord() {
    activeChord = null;
    if (audioCtx && chordGain) chordGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.22);
    const old = chordOscs;
    chordOscs = [];
    setTimeout(() => old.forEach(o => { try { o.stop(); o.disconnect(); } catch (e) {} }), 650);
    syncSoundHeader();
  }

  function muteAllAudio() {
    stopChord();
    if (audioCtx && rainGain) rainGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.2);
    $('rain-vol').value = 0;
    state.rainVisual = false;
    syncRainUI();
    syncSoundHeader();
  }

  function syncRainUI() {
    $('rain-quick-btn').textContent = state.rainVisual ? 'Rain: On' : 'Rain: Off';
    $('bg-rain-btn').classList.toggle('active', state.rainVisual);
  }

  function syncSoundHeader() {
    const rainOn = Number($('rain-vol').value) > 0;
    const anyOn = !!activeChord || rainOn;
    $('nav-sound-btn').setAttribute('aria-pressed', anyOn ? 'true' : 'false');
    $('nav-sound-label').textContent = activeChord ? activeChord : rainOn ? 'Rain' : 'Sound';
    $('scope-status').textContent = activeChord ? activeChord : rainOn ? 'Rain' : 'Idle';
    document.querySelectorAll('.chord-btn').forEach(b => b.classList.toggle('active', b.dataset.chord === activeChord));
  }

  $('chord-grid').innerHTML = Object.entries(DATA.chords).map(([k, v]) => `
    <button type="button" class="chord-btn" data-chord="${k}">
      <span class="chord-name">${k}</span>
      <span class="chord-mood">${v.mood}</span>
    </button>
  `).join('');
  document.querySelectorAll('.chord-btn').forEach(b => b.addEventListener('click', () => playChord(b.dataset.chord)));
  $('chord-vol').addEventListener('input', (e) => {
    if (audioCtx && activeChord) chordGain.gain.setTargetAtTime((Number(e.target.value) / 100) * 0.32, audioCtx.currentTime, 0.15);
  });
  $('rain-vol').addEventListener('input', (e) => setRainVolume(Number(e.target.value)));
  $('sound-mute-all').addEventListener('click', muteAllAudio);
  $('nav-sound-btn').addEventListener('click', () => {
    if (activeChord || Number($('rain-vol').value) > 0) muteAllAudio();
    else { playChord('Dm9'); setRainVolume(28); toast('Late-night Dm9 + soft rain playing'); }
  });
  $('rain-quick-btn').addEventListener('click', () => {
    if (Number($('rain-vol').value) > 0) setRainVolume(0);
    else { setRainVolume(38); toast('Monsoon rain on glass enabled'); }
  });
  $('bg-rain-btn').addEventListener('click', () => {
    state.rainVisual = !state.rainVisual;
    syncRainUI();
    saveState();
  });

  // ---------------- Living Full-Viewport Canvas ----------------
  const bgCanvas = $('bg-canvas');
  const bgCtx = bgCanvas.getContext('2d');
  const scopeCanvas = $('scope-canvas');
  const scopeCtx = scopeCanvas.getContext('2d');
  const mouse = { x: 0.55, y: 0.42, active: false };
  let t = 0;

  document.addEventListener('pointermove', (e) => {
    mouse.x = e.clientX / (window.innerWidth || 1);
    mouse.y = e.clientY / (window.innerHeight || 1);
    mouse.active = true;
  }, { passive: true });

  const stars = Array.from({ length: 58 }, () => ({
    x: Math.random(), y: Math.random(),
    vx: (Math.random() - 0.5) * 0.0005, vy: (Math.random() - 0.5) * 0.0005,
    r: 1.2 + Math.random() * 1.9
  }));
  const raindrops = Array.from({ length: 75 }, () => ({
    x: Math.random(), y: Math.random(),
    len: 14 + Math.random() * 24, spd: 0.008 + Math.random() * 0.012
  }));

  function setBgMode(mode) {
    state.bgMode = mode;
    document.querySelectorAll('.bg-mode-btn').forEach(b => b.classList.toggle('active', b.dataset.bgmode === mode));
    saveState();
  }
  document.querySelectorAll('.bg-mode-btn').forEach(b => b.addEventListener('click', () => setBgMode(b.dataset.bgmode)));

  function fitCanvas(c) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = c.clientWidth || window.innerWidth;
    const h = c.clientHeight || window.innerHeight;
    if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) {
      c.width = Math.round(w * dpr);
      c.height = Math.round(h * dpr);
    }
    return { w, h, dpr };
  }

  const waveBuf = new Uint8Array(64);
  const eqBars = document.querySelectorAll('#eq-bars span');

  function frame() {
    t += 0.01;
    const rainOn = Number($('rain-vol').value) > 0;
    if (analyser && (activeChord || rainOn)) {
      analyser.getByteTimeDomainData(waveBuf);
      let s = 0;
      for (let i = 0; i < waveBuf.length; i++) s += Math.abs(waveBuf[i] - 128);
      audioEnergy = Math.min(1, (s / waveBuf.length) / 22);
    } else audioEnergy *= 0.92;

    eqBars.forEach((b, i) => {
      b.style.height = (activeChord || rainOn ? (3.5 + Math.abs(Math.sin(t * 5 + i * 1.3)) * 8) : [4, 7.5, 5][i]).toFixed(1) + 'px';
    });

    const { w, h, dpr } = fitCanvas(bgCanvas);
    bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    bgCtx.clearRect(0, 0, w, h);

    if (state.bgMode === 'harmonics') {
      const cols = [palette.a1, palette.a2, palette.sage, palette.rose];
      for (let l = 0; l < 5; l++) {
        bgCtx.beginPath();
        bgCtx.lineWidth = l === 0 ? 1.8 : 1.05;
        bgCtx.globalAlpha = 0.08 + (5 - l) * 0.045 + audioEnergy * 0.14;
        bgCtx.strokeStyle = cols[l % cols.length];
        for (let x = 0; x <= w; x += 14) {
          const nx = x / w;
          const dist = Math.exp(-Math.pow((nx - mouse.x) * 3.4, 2));
          const pull = mouse.active ? (mouse.y - 0.5) * 85 * dist : 0;
          const y = h * (0.28 + l * 0.09) + Math.sin(nx * (3.6 + l * 0.5) + t * (0.9 + l * 0.15)) * (26 + l * 8 + audioEnergy * 28) + pull * 0.45;
          if (x === 0) bgCtx.moveTo(x, y); else bgCtx.lineTo(x, y);
        }
        bgCtx.stroke();
      }
      bgCtx.globalAlpha = 1;
    } else if (state.bgMode === 'constellation') {
      stars.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > 1) p.vx *= -1;
        if (p.y < 0 || p.y > 1) p.vy *= -1;
        if (mouse.active) {
          const dx = mouse.x - p.x, dy = mouse.y - p.y, d = Math.hypot(dx, dy);
          if (d < 0.22 && d > 0.02) { p.x += dx * 0.0022; p.y += dy * 0.0022; }
        }
      });
      for (let i = 0; i < stars.length; i++) {
        for (let j = i + 1; j < stars.length; j++) {
          const a = stars[i], b = stars[j];
          const dist = Math.hypot((a.x - b.x) * w, (a.y - b.y) * h);
          if (dist < 145) {
            bgCtx.strokeStyle = palette.a1;
            bgCtx.globalAlpha = (1 - dist / 145) * 0.16;
            bgCtx.beginPath(); bgCtx.moveTo(a.x * w, a.y * h); bgCtx.lineTo(b.x * w, b.y * h); bgCtx.stroke();
          }
        }
        const p = stars[i];
        bgCtx.fillStyle = i % 3 === 0 ? palette.a2 : palette.a1;
        bgCtx.globalAlpha = 0.36 + audioEnergy * 0.28;
        bgCtx.beginPath(); bgCtx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2); bgCtx.fill();
      }
      bgCtx.globalAlpha = 1;
    } else {
      const cx = w * (0.58 + (mouse.x - 0.5) * 0.12);
      const cy = h * (0.44 + (mouse.y - 0.5) * 0.08);
      for (let r = 1; r <= 5; r++) {
        const rx = r * Math.min(w, h) * 0.12 + audioEnergy * r * 5;
        const ry = rx * (0.44 + r * 0.04);
        bgCtx.save();
        bgCtx.translate(cx, cy);
        bgCtx.rotate(-0.2 + r * 0.09 + Math.sin(t * 0.25) * 0.05);
        bgCtx.strokeStyle = r % 2 === 0 ? palette.a2 : palette.a1;
        bgCtx.globalAlpha = 0.14 + (5 - r) * 0.03;
        bgCtx.lineWidth = 1.2;
        bgCtx.beginPath(); bgCtx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); bgCtx.stroke();
        const ang = t * (0.85 - r * 0.11) + r * 1.6;
        bgCtx.globalAlpha = 0.65;
        bgCtx.fillStyle = r % 2 === 0 ? palette.rose : palette.a1;
        bgCtx.beginPath(); bgCtx.arc(Math.cos(ang) * rx, Math.sin(ang) * ry, 2.6 + audioEnergy * 1.5, 0, Math.PI * 2); bgCtx.fill();
        bgCtx.restore();
      }
      bgCtx.globalAlpha = 1;
    }

    if (state.rainVisual) {
      bgCtx.strokeStyle = palette.fg;
      bgCtx.lineWidth = 1;
      raindrops.forEach(d => {
        d.y += d.spd; d.x -= d.spd * 0.14;
        if (d.y > 1.05) { d.y = -0.05; d.x = Math.random() * 1.1; }
        bgCtx.globalAlpha = 0.11;
        bgCtx.beginPath();
        bgCtx.moveTo(d.x * w, d.y * h);
        bgCtx.lineTo(d.x * w - d.len * 0.14, d.y * h + d.len);
        bgCtx.stroke();
      });
      bgCtx.globalAlpha = 1;
    }

    // Scope canvas (only visible in Shelf room)
    if (currentRoom === 'reading') {
      const sc = fitCanvas(scopeCanvas);
      scopeCtx.setTransform(sc.dpr, 0, 0, sc.dpr, 0, 0);
      scopeCtx.clearRect(0, 0, sc.w, sc.h);
      scopeCtx.strokeStyle = (activeChord || rainOn) ? palette.a1 : palette.border;
      scopeCtx.lineWidth = 2;
      scopeCtx.beginPath();
      for (let x = 0; x <= sc.w; x += 4) {
        const idx = Math.floor((x / sc.w) * (waveBuf.length - 1));
        const val = (activeChord || rainOn) ? (waveBuf[idx] - 128) / 128 : Math.sin(x * 0.045 + t * 2) * 0.07;
        const y = sc.h / 2 + val * (sc.h * 0.85);
        if (x === 0) scopeCtx.moveTo(x, y); else scopeCtx.lineTo(x, y);
      }
      scopeCtx.stroke();
    }

    requestAnimationFrame(frame);
  }

  // ---------------- Live Metrics, Syllabus Radar, Plan, Mocks ----------------
  function getChapter(id) { return state.syllabus.find(c => c.id === id) || state.syllabus[0]; }

  function computeSnapshot() {
    const subjects = ['Physics', 'Chemistry', 'Maths'];
    const bySub = {};
    subjects.forEach(s => {
      const chs = state.syllabus.filter(c => c.subject === s);
      const pct = Math.round((chs.reduce((a, c) => a + STAGE_SCORE[c.stage], 0) / chs.length) * 100);
      const mins = chs.reduce((a, c) => a + c.mins, 0);
      bySub[s] = { pct, mins, count: chs.length };
    });
    const overall = Math.round((state.syllabus.reduce((a, c) => a + STAGE_SCORE[c.stage], 0) / state.syllabus.length) * 100);
    const needsPyq = state.syllabus.filter(c => c.weight === 'High' && c.stage === 1).sort((a, b) => (b.daysAgo ?? 99) - (a.daysAgo ?? 99));
    const untouchedHigh = state.syllabus.filter(c => c.weight === 'High' && c.stage === 0);
    const weakestSub = subjects.slice().sort((a, b) => bySub[a].mins - bySub[b].mins)[0];
    const latestMock = state.mocks[state.mocks.length - 1];
    const daysLeft = Math.max(0, Math.ceil((JEE_TARGET - new Date()) / 86400000));
    return { overall, bySub, needsPyq, untouchedHigh, weakestSub, latestMock, daysLeft };
  }

  let nudgeList = [];
  let nudgeIdx = 0;
  function refreshNudges() {
    const snap = computeSnapshot();
    const firstPyq = snap.needsPyq[0];
    nudgeList = [];
    if (firstPyq) nudgeList.push(`${firstPyq.name} is High weightage with only Theory done — do 15 PYQs before moving on.`);
    nudgeList.push(`${snap.weakestSub} has the least logged hours (${Math.round(snap.bySub[snap.weakestSub].mins / 60 * 10) / 10}h) — give it one calm 25m block today.`);
    if (snap.latestMock) nudgeList.push(`Latest mock: ${snap.latestMock.score}/${snap.latestMock.total}. Main gap logged: ${snap.latestMock.gap}.`);
    nudgeList.push(`${snap.daysLeft} days to JEE 2028. Consistency beats panic every single week.`);
    $('guru-pulse-text').textContent = nudgeList[0];
  }
  setInterval(() => {
    if (!nudgeList.length) return;
    const el = $('guru-pulse-text');
    el.classList.add('fade');
    setTimeout(() => {
      nudgeIdx = (nudgeIdx + 1) % nudgeList.length;
      el.textContent = nudgeList[nudgeIdx];
      el.classList.remove('fade');
    }, 300);
  }, 5600);
  $('guru-pulse-btn').addEventListener('click', () => goRoom('guru'));

  function renderMetrics() {
    const snap = computeSnapshot();
    $('home-today-hrs').textContent = (state.todayMins / 60).toFixed(1) + 'h';
    $('home-syllabus-pct').textContent = snap.overall + '%';
    $('home-streak').textContent = state.streak + 'd';
    $('portal-desk-meta').textContent = `${state.syllabus.length} chapters · ${snap.overall}% depth`;

    // Balance bars
    const maxMins = Math.max(1, ...['Physics', 'Chemistry', 'Maths'].map(s => snap.bySub[s].mins));
    const subColor = { Physics: 'var(--accent-1)', Chemistry: 'var(--sage)', Maths: 'var(--accent-2)' };
    $('balance-bars').innerHTML = ['Physics', 'Chemistry', 'Maths'].map(s => `
      <div class="bal-row">
        <div class="bal-top">
          <span>${s}</span>
          <span class="mono" style="color:var(--muted);">${snap.bySub[s].pct}% depth · ${(snap.bySub[s].mins / 60).toFixed(1)}h</span>
        </div>
        <div class="bal-track"><div class="bal-fill" style="width:${Math.round((snap.bySub[s].mins / maxMins) * 100)}%; background:${subColor[s]};"></div></div>
      </div>
    `).join('');

    const rec = snap.needsPyq[0] || snap.untouchedHigh[0];
    $('balance-insight').innerHTML = rec
      ? `Highest-ROI move: <strong style="color:var(--fg);">${rec.name}</strong> (${rec.subject}, High weightage · ${STAGES[rec.stage]}).`
      : `All high-weightage chapters are moving strongly. Keep cycling revision.`;
    refreshNudges();
  }

  function populateChapterSelects() {
    const opts = state.syllabus.map(c => `<option value="${c.id}">${c.subject} · ${c.name}</option>`).join('');
    $('chapter-select').innerHTML = opts;
    $('plan-chap').innerHTML = opts;
    $('chapter-select').value = state.activeChapterId;
    const ch = getChapter(state.activeChapterId);
    $('timer-active-chap').textContent = ch.name;
  }
  $('chapter-select').addEventListener('change', (e) => {
    state.activeChapterId = e.target.value;
    $('timer-active-chap').textContent = getChapter(state.activeChapterId).name;
    saveState();
  });

  // Syllabus Grid
  let sFilter = 'all';
  function renderSyllabus() {
    document.querySelectorAll('.sfilter-btn').forEach(b => b.classList.toggle('active', b.dataset.sfilter === sFilter));
    const items = state.syllabus.filter(c => {
      if (sFilter === 'all') return true;
      if (sFilter === 'priority') return c.weight === 'High' && c.stage < 2;
      return c.subject === sFilter;
    });
    $('syllabus-grid').innerHTML = items.map(c => `
      <div class="chap-card">
        <div class="chap-top">
          <div>
            <div class="chap-name">${c.name}</div>
            <div class="chap-sub">${c.subject} · Cl ${c.cls} · ${(c.mins / 60).toFixed(1)}h${c.daysAgo !== null ? ' · ' + c.daysAgo + 'd ago' : ''}</div>
          </div>
          <span class="weight-tag ${c.weight === 'High' ? 'w-high' : 'w-medium'}">${c.weight}</span>
        </div>
        <button type="button" class="stage-btn st-${c.stage}" data-chap="${c.id}">
          <span>${STAGES[c.stage]}</span>
          <span>tap →</span>
        </button>
      </div>
    `).join('');
    document.querySelectorAll('.stage-btn').forEach(b => {
      b.addEventListener('click', () => {
        const ch = state.syllabus.find(x => x.id === b.dataset.chap);
        if (!ch) return;
        ch.stage = (ch.stage + 1) % 4;
        if (ch.stage > 0) ch.daysAgo = 0;
        if (ch.stage === 3) { playChime(); toast(`${ch.name} marked Strong ✦`); }
        else toast(`${ch.name} → ${STAGES[ch.stage]}`);
        saveState();
        renderSyllabus();
        renderMetrics();
        if (currentRoom === 'guru') renderGuruContext();
      });
    });
  }
  document.querySelectorAll('.sfilter-btn').forEach(b => b.addEventListener('click', () => { sFilter = b.dataset.sfilter; renderSyllabus(); }));

  // Today's Plan
  function renderPlan() {
    const done = state.plan.filter(t => t.done).length;
    $('plan-count').textContent = `${done}/${state.plan.length} done`;
    $('plan-list').innerHTML = state.plan.map(item => {
      const ch = getChapter(item.chapterId);
      return `
        <div class="plan-item ${item.done ? 'done' : ''}">
          <button type="button" class="check-btn" data-toggle="${item.id}" aria-label="Toggle done">${item.done ? '✓' : ''}</button>
          <div class="plan-info">
            <span class="plan-text">${esc(item.text)}</span>
            <span class="plan-meta">${ch.subject} · ${ch.name} · ${item.mins}m</span>
          </div>
          <button type="button" class="mini-btn" data-focus="${item.id}">Focus</button>
          <button type="button" class="mini-btn" data-del="${item.id}" aria-label="Delete task">×</button>
        </div>
      `;
    }).join('');
    document.querySelectorAll('[data-toggle]').forEach(b => b.addEventListener('click', () => {
      const it = state.plan.find(x => x.id === b.dataset.toggle);
      if (it) { it.done = !it.done; saveState(); renderPlan(); }
    }));
    document.querySelectorAll('[data-focus]').forEach(b => b.addEventListener('click', () => {
      const it = state.plan.find(x => x.id === b.dataset.focus);
      if (!it) return;
      focusOnChapter(it.chapterId, it.mins);
    }));
    document.querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', () => {
      state.plan = state.plan.filter(x => x.id !== b.dataset.del);
      saveState(); renderPlan();
    }));
  }
  $('plan-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const txt = $('plan-input').value.trim();
    if (!txt) return;
    state.plan.unshift({ id: 't' + Date.now(), text: txt, chapterId: $('plan-chap').value, mins: 30, done: false });
    $('plan-input').value = '';
    saveState(); renderPlan(); toast('Added to Today’s Plan');
  });

  // Mock Sparkline
  function renderMocks() {
    const svg = $('mock-svg');
    const latest = state.mocks[state.mocks.length - 1];
    $('mock-latest-chip').textContent = latest ? `Latest: ${latest.score}/${latest.total}` : 'No mocks';
    if (!state.mocks.length) { svg.innerHTML = ''; return; }
    const padX = 42, padY = 22, w = 540 - padX * 2, h = 138 - padY * 2;
    const pts = state.mocks.map((m, i) => ({
      x: padX + (state.mocks.length === 1 ? w / 2 : (i / (state.mocks.length - 1)) * w),
      y: padY + h - (Math.min(300, Math.max(0, m.score)) / 300) * h,
      m
    }));
    const lineD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
    const areaD = `${lineD} L ${pts[pts.length - 1].x.toFixed(1)} ${padY + h} L ${pts[0].x.toFixed(1)} ${padY + h} Z`;
    svg.innerHTML = `
      <defs>
        <linearGradient id="mkGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--accent-1)" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="var(--accent-1)" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <line x1="${padX}" y1="${padY}" x2="${padX + w}" y2="${padY}" stroke="var(--border)" stroke-dasharray="3 5"/>
      <line x1="${padX}" y1="${padY + h / 2}" x2="${padX + w}" y2="${padY + h / 2}" stroke="var(--border)" stroke-dasharray="3 5"/>
      <line x1="${padX}" y1="${padY + h}" x2="${padX + w}" y2="${padY + h}" stroke="var(--border)"/>
      <text x="8" y="${padY + 4}" font-size="11" fill="var(--subtle)" font-family="var(--font-mono)">300</text>
      <text x="8" y="${padY + h / 2 + 4}" font-size="11" fill="var(--subtle)" font-family="var(--font-mono)">150</text>
      <path d="${areaD}" fill="url(#mkGrad)" />
      <path d="${lineD}" fill="none" stroke="var(--accent-1)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
      ${pts.map(p => `
        <circle cx="${p.x}" cy="${p.y}" r="4.5" fill="var(--card-solid)" stroke="var(--accent-1)" stroke-width="2.5"/>
        <text x="${p.x}" y="${p.y - 10}" text-anchor="middle" font-size="11" fill="var(--fg)" font-family="var(--font-mono)">${esc(p.m.score)}</text>
        <text x="${p.x}" y="${padY + h + 16}" text-anchor="middle" font-size="10.5" fill="var(--subtle)" font-family="var(--font-mono)">${esc(p.m.label)}</text>
      `).join('')}
    `;
  }
  $('mock-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const label = $('mock-label').value.trim();
    const score = Math.min(300, Math.max(0, Number($('mock-score').value)));
    const gap = $('mock-gap').value.trim();
    if (!label || !gap) return;
    state.mocks.push({ id: 'mk' + Date.now(), label, score, total: 300, gap, silly: 10, date: 'Today' });
    $('mock-label').value = ''; $('mock-score').value = ''; $('mock-gap').value = '';
    saveState(); renderMocks(); renderMetrics(); toast(`Logged ${label}: ${score}/300`);
  });

  // ---------------- Living Focus Timer ----------------
  const CIRC = 603.19;
  let timerMode = 'pomodoro', targetSec = 25 * 60, secVal = targetSec, timerId = null, elapsedRun = 0;

  function renderTimerUI() {
    const m = String(Math.floor(secVal / 60)).padStart(2, '0');
    const s = String(secVal % 60).padStart(2, '0');
    $('timer-display').textContent = `${m}:${s}`;
    let frac = 0;
    if (timerMode === 'pomodoro') frac = targetSec > 0 ? (targetSec - secVal) / targetSec : 0;
    else frac = (secVal % 3600) / 3600;
    $('timer-arc').setAttribute('stroke-dashoffset', (CIRC * frac).toFixed(2));
  }

  function focusOnChapter(chapId, mins = 25) {
    state.activeChapterId = chapId;
    $('chapter-select').value = chapId;
    $('timer-active-chap').textContent = getChapter(chapId).name;
    stopTimerRaw();
    timerMode = 'pomodoro';
    document.querySelectorAll('.tmode-btn').forEach(b => b.classList.toggle('active', b.dataset.tmode === 'pomodoro'));
    $('preset-bar').style.display = 'flex';
    targetSec = mins * 60;
    secVal = targetSec;
    elapsedRun = 0;
    renderTimerUI();
    goRoom('desk');
    toast(`Timer loaded · ${getChapter(chapId).name} (${mins}m)`);
  }

  function stopTimerRaw() {
    if (timerId) { clearInterval(timerId); timerId = null; }
    $('aura-ring').classList.remove('running');
    $('timer-start-btn').textContent = 'Start Focus';
    $('timer-state').textContent = 'READY';
  }

  function logSession(mins) {
    const add = Math.max(1, Math.round(mins));
    const ch = getChapter(state.activeChapterId);
    ch.mins += add;
    ch.daysAgo = 0;
    state.todayMins += add;
    saveState();
    renderMetrics();
    renderSyllabus();
    playChime();
    toast(`Logged +${add}m on ${ch.name}`);
  }

  document.querySelectorAll('.tmode-btn').forEach(b => b.addEventListener('click', () => {
    stopTimerRaw();
    timerMode = b.dataset.tmode;
    document.querySelectorAll('.tmode-btn').forEach(x => x.classList.toggle('active', x === b));
    $('preset-bar').style.display = timerMode === 'pomodoro' ? 'flex' : 'none';
    secVal = timerMode === 'pomodoro' ? targetSec : 0;
    elapsedRun = 0;
    renderTimerUI();
  }));
  document.querySelectorAll('.preset-btn').forEach(b => b.addEventListener('click', () => {
    stopTimerRaw();
    document.querySelectorAll('.preset-btn').forEach(x => x.classList.toggle('active', x === b));
    targetSec = Number(b.dataset.mins) * 60;
    secVal = targetSec;
    elapsedRun = 0;
    renderTimerUI();
  }));
  $('timer-start-btn').addEventListener('click', () => {
    $('quit-box').classList.remove('show');
    if (timerId) {
      clearInterval(timerId); timerId = null;
      $('aura-ring').classList.remove('running');
      $('timer-start-btn').textContent = 'Resume';
      $('timer-state').textContent = 'PAUSED';
    } else {
      $('aura-ring').classList.add('running');
      $('timer-start-btn').textContent = 'Pause';
      $('timer-state').textContent = 'FOCUSING';
      timerId = setInterval(() => {
        elapsedRun += 1;
        if (timerMode === 'pomodoro') {
          secVal = Math.max(0, secVal - 1);
          renderTimerUI();
          if (secVal === 0) {
            stopTimerRaw();
            logSession(targetSec / 60);
            secVal = targetSec;
            elapsedRun = 0;
            renderTimerUI();
          }
        } else {
          secVal += 1;
          renderTimerUI();
        }
      }, 1000);
    }
  });
  $('timer-log-btn').addEventListener('click', () => {
    const mins = elapsedRun >= 60 ? elapsedRun / 60 : (timerMode === 'pomodoro' ? 25 : 15);
    stopTimerRaw();
    logSession(mins);
    secVal = timerMode === 'pomodoro' ? targetSec : 0;
    elapsedRun = 0;
    renderTimerUI();
  });
  $('timer-quit-btn').addEventListener('click', () => {
    stopTimerRaw();
    $('quit-box').classList.add('show');
  });
  document.querySelectorAll('.quit-reason').forEach(b => b.addEventListener('click', () => {
    state.lastQuit = `${b.dataset.reason} (${getChapter(state.activeChapterId).name})`;
    saveState();
    $('quit-box').classList.remove('show');
    toast('Noted honestly. Reset and try a smaller block.');
    secVal = timerMode === 'pomodoro' ? targetSec : 0;
    elapsedRun = 0;
    renderTimerUI();
  }));

  // ---------------- Personal 1-to-1 Guru ----------------
  const MODE_LABELS = {
    plan: 'Plan My Day', doubt: 'Ask a Doubt', mock: 'Mock Post-Mortem',
    sos: 'SOS / Low Mood', night: 'Night Check-in'
  };

  function buildStudentJSON() {
    const snap = computeSnapshot();
    return {
      student: 'Lakshya Gupta (Class 11 · Bareilly)',
      daysToJEE2028: snap.daysLeft,
      hoursToday: Number((state.todayMins / 60).toFixed(1)),
      streakDays: state.streak,
      overallDepthPct: snap.overall,
      subjects: {
        Physics: `${snap.bySub.Physics.pct}% (${(snap.bySub.Physics.mins / 60).toFixed(1)}h)`,
        Chemistry: `${snap.bySub.Chemistry.pct}% (${(snap.bySub.Chemistry.mins / 60).toFixed(1)}h)`,
        Maths: `${snap.bySub.Maths.pct}% (${(snap.bySub.Maths.mins / 60).toFixed(1)}h)`
      },
      weakestSubject: snap.weakestSub,
      topNeedsPYQ: snap.needsPyq[0]?.name || 'None',
      latestMock: snap.latestMock ? `${snap.latestMock.score}/300 · gap: ${snap.latestMock.gap}` : 'None',
      lastQuitReason: state.lastQuit || 'None',
      istHour: getISTHour()
    };
  }

  function renderGuruContext() {
    $('guru-snapshot').textContent = JSON.stringify(buildStudentJSON(), null, 2);
    $('guru-engine-badge').textContent = state.apiKey ? 'Live Gemini' : 'Local Engine';
    $('guru-subtitle').textContent = `Mode: ${MODE_LABELS[state.guruMode]} · Reads live PCM state`;
    $('byok-input').value = state.apiKey || '';
  }

  function generateLocalGuruReply(userMsg) {
    const snap = computeSnapshot();
    const ctx = buildStudentJSON();
    const targetChap = snap.needsPyq[0] || snap.untouchedHigh[0] || state.syllabus[1];
    const m = userMsg.toLowerCase();

    if (/skip|leave|quit|give up/.test(m)) {
      return {
        text: `I hear why you want to drop it — frustration makes whole chapters look impossible. But with ${ctx.daysToJEE2028} days left and overall depth at ${ctx.overallDepthPct}%, skipping a high-weightage piece quietly costs you far more later. We don’t need mastery tonight; we just need momentum.`,
        action: { label: `Start 25m on ${targetChap.name}`, chapterId: targetChap.id, mins: 25 }
      };
    }
    if (state.guruMode === 'sos' || /tired|sad|burnout|panic|anxious|stressed|overwhelmed|low/.test(m)) {
      return {
        text: `Breathe first — you’ve already put in ${ctx.hoursToday}h today and kept a ${ctx.streakDays}-day desk streak alive. One shaky evening doesn’t touch JEE 2028. Put on soft rain in the Shelf room, close the heavy problem sheet for 15 minutes, and come back only if your head clears — otherwise sleep beats guilt-studying.`,
        action: { label: 'Take a 10m calm break timer', chapterId: state.activeChapterId, mins: 10 }
      };
    }
    if (state.guruMode === 'mock') {
      const mk = snap.latestMock;
      return {
        text: mk
          ? `Your latest mock was ${mk.score}/${mk.total}. The logged gap is “${mk.gap}” (plus ~${mk.silly} marks lost to silly slips). Don’t chase 30 new questions yet — spend one clean block turning that single gap from red to boring.`
          : `Log one mock score on your Desk and I’ll separate concept gaps from silly mistakes with you.`,
        action: { label: `Fix ${targetChap.name} (25m)`, chapterId: targetChap.id, mins: 25 }
      };
    }
    if (state.guruMode === 'night') {
      return {
        text: `Day check: ${ctx.hoursToday}h logged, ${ctx.weakestSubject} is your quietest subject (${ctx.subjects[ctx.weakestSubject]}). Don’t replay what didn’t happen today — pick tomorrow’s very first 25-minute block right now so your morning starts zero-friction.`,
        action: { label: `Load ${targetChap.name} for tomorrow`, chapterId: targetChap.id, mins: 25 }
      };
    }
    if (state.guruMode === 'doubt') {
      return {
        text: `Before jumping to the solution, isolate the exact step that broke: is it the free-body diagram / sign convention, a missing conservation law, or algebra? Write down the givens and what is conserved first. (If you want full step-by-step LLM explanations right inside here, paste an optional Gemini key on the left — kept strictly in your browser.)`,
        action: { label: `25m drill on ${targetChap.name}`, chapterId: targetChap.id, mins: 25 }
      };
    }
    return {
      text: `You’re at ${ctx.overallDepthPct}% syllabus depth (${ctx.hoursToday}h logged today, ${ctx.daysToJEE2028} days left). ${snap.weakestSub} is trailing in hours (${ctx.subjects[snap.weakestSub]}), and ${targetChap.name} is High weightage at “${STAGES[targetChap.stage]}”. Lock that in with PYQs before starting anything shiny and new.`,
      action: { label: `Start 25m on ${targetChap.name}`, chapterId: targetChap.id, mins: 25 }
    };
  }

  async function askGeminiBYOK(userMsg) {
    const sys = `You are Lakshya Gupta's personal 1-to-1 JEE 2028 mentor ("Guru") inside his private late-night personal website. Rules: (1) Warm, sensible, never sycophantic — validate the feeling, correct shaky thinking honestly. (2) Always cite his live numbers from the JSON snapshot. (3) Keep answers crisp (3-5 short sentences) and end with ONE tiny doable next action. Student Snapshot: ${JSON.stringify(buildStudentJSON())}`;
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(state.apiKey)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: sys }] },
        contents: [{ role: 'user', parts: [{ text: `[Mode: ${MODE_LABELS[state.guruMode]}] ${userMsg}` }] }]
      })
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const json = await res.json();
    return json?.candidates?.[0]?.content?.parts?.[0]?.text || 'No response text returned.';
  }

  function renderChat() {
    if (!state.chat.length || (state.chat.length === 1 && !state.chat[0].text)) {
      const snap = computeSnapshot();
      const target = snap.needsPyq[0] || state.syllabus[1];
      state.chat = [{
        role: 'guru',
        text: `Welcome back to the desk, Lakshya. I see ${buildStudentJSON().overallDepthPct}% depth across PCM, ${(state.todayMins / 60).toFixed(1)}h logged today, and ${snap.weakestSub} running lightest. What’s on your mind — planning the next block, a stubborn chapter, or a low evening?`,
        action: { label: `Start 25m on ${target.name}`, chapterId: target.id, mins: 25 }
      }];
    }
    const stream = $('chat-stream');
    stream.innerHTML = state.chat.map((m, i) => `
      <div class="msg ${m.role === 'user' ? 'msg-user' : 'msg-guru'}">
        <div>${esc(m.text).replace(/\n/g, '<br/>')}</div>
        ${m.action ? `<button type="button" class="msg-action" data-cact="${i}">${esc(m.action.label)} →</button>` : ''}
      </div>
    `).join('');
    stream.scrollTop = stream.scrollHeight;
    document.querySelectorAll('[data-cact]').forEach(b => b.addEventListener('click', () => {
      const a = state.chat[Number(b.dataset.cact)]?.action;
      if (a) focusOnChapter(a.chapterId, a.mins);
    }));
  }

  document.querySelectorAll('.gmode-btn').forEach(b => b.addEventListener('click', () => {
    state.guruMode = b.dataset.gmode;
    document.querySelectorAll('.gmode-btn').forEach(x => x.classList.toggle('active', x === b));
    renderGuruContext();
    saveState();
  }));

  $('chat-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const txt = $('chat-input').value.trim();
    if (!txt) return;
    $('chat-input').value = '';
    state.chat.push({ role: 'user', text: txt });
    renderChat();

    const snap = computeSnapshot();
    const target = snap.needsPyq[0] || state.syllabus[1];
    if (state.apiKey) {
      try {
        state.chat.push({ role: 'guru', text: 'Thinking…' });
        renderChat();
        const reply = await askGeminiBYOK(txt);
        state.chat.pop();
        state.chat.push({ role: 'guru', text: reply, action: { label: `Start 25m on ${target.name}`, chapterId: target.id, mins: 25 } });
      } catch (err) {
        state.chat.pop();
        const fallback = generateLocalGuruReply(txt);
        state.chat.push({ role: 'guru', text: `(Live key call failed — using local Guru instead.)\n\n${fallback.text}`, action: fallback.action });
      }
    } else {
      const reply = generateLocalGuruReply(txt);
      state.chat.push({ role: 'guru', text: reply.text, action: reply.action });
    }
    saveState();
    renderChat();
  });

  $('guru-clear-chat').addEventListener('click', () => { state.chat = []; saveState(); renderChat(); });
  $('byok-save').addEventListener('click', () => {
    state.apiKey = $('byok-input').value.trim();
    saveState(); renderGuruContext();
    toast(state.apiKey ? 'Gemini key saved locally in browser' : 'Cleared key');
  });
  $('byok-clear').addEventListener('click', () => {
    state.apiKey = ''; $('byok-input').value = '';
    saveState(); renderGuruContext(); toast('Switched back to Local Guru');
  });

  // ---------------- Writing Archive & Reader Drawer ----------------
  let wFilter = 'all', wSearch = '', wSort = 'newest', filteredPieces = [...DATA.pieces];
  function renderWriting() {
    document.querySelectorAll('.wfilter-btn').forEach(b => b.classList.toggle('active', b.dataset.wfilter === wFilter));
    filteredPieces = DATA.pieces.filter(p => {
      if (wFilter !== 'all' && p.category !== wFilter) return false;
      if (wSearch && !(p.title + ' ' + p.summary + ' ' + p.categoryLabel).toLowerCase().includes(wSearch)) return false;
      return true;
    }).sort((a, b) => wSort === 'shortest' ? a.readMin - b.readMin : wSort === 'longest' ? b.readMin - a.readMin : b.order - a.order);

    const grid = $('writing-grid');
    $('writing-empty').style.display = filteredPieces.length ? 'none' : 'block';
    grid.innerHTML = '';
    filteredPieces.forEach((p, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gcard essay-card';
      btn.innerHTML = `
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:14px;">
            <span class="chip" style="color:${p.color}; border-color:color-mix(in srgb,${p.color} 40%,transparent);">${p.categoryLabel}</span>
            <span class="mono" style="font-size:11.5px; color:var(--subtle);">${p.date} · ${p.readMin}m</span>
          </div>
          <h3>${p.title}</h3>
          <p>${p.summary}</p>
        </div>
        <div class="portal-foot" style="color:${p.color};">
          <span>Read excerpt</span><span>→</span>
        </div>
      `;
      bindTilt(btn);
      btn.addEventListener('click', () => openDrawer(idx));
      grid.appendChild(btn);
    });
  }
  document.querySelectorAll('.wfilter-btn').forEach(b => b.addEventListener('click', () => { wFilter = b.dataset.wfilter; renderWriting(); }));
  $('writing-search').addEventListener('input', (e) => { wSearch = e.target.value.trim().toLowerCase(); renderWriting(); });
  $('writing-sort').addEventListener('change', (e) => { wSort = e.target.value; renderWriting(); });

  let drawerIdx = 0, fontSize = 19;
  function openDrawer(idx) {
    drawerIdx = idx;
    const p = filteredPieces[idx];
    if (!p) return;
    $('drawer-meta').textContent = `${p.categoryLabel} · ${p.date} · ${p.readMin}m`;
    $('drawer-title').textContent = p.title;
    $('drawer-summary').textContent = p.summary;
    $('drawer-body').innerHTML = p.paragraphs.map(s => `<p>${s}</p>`).join('');
    $('drawer-body').style.fontSize = fontSize + 'px';
    $('drawer-url').href = p.url;
    $('drawer-index').textContent = `${idx + 1} / ${filteredPieces.length}`;
    $('drawer-scroll').scrollTop = 0;
    $('drawer-progress').style.width = '0%';
    $('reader-backdrop').classList.add('open');
  }
  $('drawer-close').addEventListener('click', () => $('reader-backdrop').classList.remove('open'));
  $('reader-backdrop').addEventListener('click', (e) => { if (e.target === $('reader-backdrop')) $('reader-backdrop').classList.remove('open'); });
  $('font-inc').addEventListener('click', () => { fontSize = Math.min(25, fontSize + 1); $('drawer-body').style.fontSize = fontSize + 'px'; });
  $('font-dec').addEventListener('click', () => { fontSize = Math.max(15, fontSize - 1); $('drawer-body').style.fontSize = fontSize + 'px'; });
  $('drawer-prev').addEventListener('click', () => openDrawer((drawerIdx - 1 + filteredPieces.length) % filteredPieces.length));
  $('drawer-next').addEventListener('click', () => openDrawer((drawerIdx + 1) % filteredPieces.length));
  $('drawer-scroll').addEventListener('scroll', () => {
    const s = $('drawer-scroll');
    const max = s.scrollHeight - s.clientHeight;
    $('drawer-progress').style.width = (max > 0 ? Math.min(100, (s.scrollTop / max) * 100) : 100) + '%';
  });

  // ---------------- Reading Shelf & Philosophy Compass ----------------
  const SVG_NS = 'http://www.w3.org/2000/svg';
  let selThinker = 3;
  function renderCompass() {
    const gWrap = $('compass-nodes');
    gWrap.innerHTML = '';
    DATA.thinkers.forEach((th, idx) => {
      const g = document.createElementNS(SVG_NS, 'g');
      g.setAttribute('transform', `translate(${th.x}, 82)`);
      g.style.cursor = 'pointer';
      const on = idx === selThinker;
      if (on) {
        const halo = document.createElementNS(SVG_NS, 'circle');
        halo.setAttribute('r', '22'); halo.setAttribute('fill', th.color); halo.setAttribute('opacity', '0.2');
        g.appendChild(halo);
      }
      const c = document.createElementNS(SVG_NS, 'circle');
      c.setAttribute('r', on ? '11' : '8');
      c.setAttribute('fill', on ? th.color : 'var(--card-solid)');
      c.setAttribute('stroke', th.color); c.setAttribute('stroke-width', '2.5');
      g.appendChild(c);
      const t1 = document.createElementNS(SVG_NS, 'text');
      t1.setAttribute('y', idx % 2 === 0 ? '-24' : '34');
      t1.setAttribute('text-anchor', 'middle'); t1.setAttribute('font-size', '12');
      t1.setAttribute('font-weight', on ? '600' : '400');
      t1.setAttribute('fill', on ? 'var(--fg)' : 'var(--muted)');
      t1.textContent = th.name;
      g.appendChild(t1);
      const t2 = document.createElementNS(SVG_NS, 'text');
      t2.setAttribute('y', idx % 2 === 0 ? '-40' : '50');
      t2.setAttribute('text-anchor', 'middle'); t2.setAttribute('font-size', '10.5');
      t2.setAttribute('fill', 'var(--subtle)');
      t2.textContent = th.era;
      g.appendChild(t2);
      g.addEventListener('click', () => { selThinker = idx; renderCompass(); });
      gWrap.appendChild(g);
    });
    const act = DATA.thinkers[selThinker];
    $('thinker-name').textContent = act.name;
    $('thinker-era').textContent = act.era;
    $('thinker-question').textContent = act.q;
    $('thinker-shelf').textContent = act.shelf;
  }

  let bFilter = 'all';
  function renderBooks() {
    document.querySelectorAll('.bfilter-btn').forEach(b => b.classList.toggle('active', b.dataset.bfilter === bFilter));
    const items = bFilter === 'all' ? DATA.books : DATA.books.filter(b => b.status === bFilter);
    $('book-grid').innerHTML = items.map(b => `
      <article class="gcard book-card">
        <div class="book-spine" style="background:${b.color};"></div>
        <div style="display:flex; flex-direction:column; justify-content:space-between; gap:10px; flex:1; min-width:0;">
          <div>
            <span class="mono" style="font-size:11px; color:${b.color};">${b.label}</span>
            <h3 class="book-title">${b.title}</h3>
            <p style="margin:0; font-size:12.5px; color:var(--muted);">by ${b.author}</p>
          </div>
          <p style="margin:0; padding-top:10px; border-top:1px solid var(--border); font-size:12px; color:var(--subtle);">${b.note}</p>
        </div>
      </article>
    `).join('');
  }
  document.querySelectorAll('.bfilter-btn').forEach(b => b.addEventListener('click', () => { bFilter = b.dataset.bfilter; renderBooks(); }));

  // ---------------- Cmd+K Command Palette ----------------
  const ACTIONS = [
    { label: 'Go to Home Atrium', hint: 'Room', run: () => goRoom('home') },
    { label: 'Go to JEE 2028 Study Desk', hint: 'Room', run: () => goRoom('desk') },
    { label: 'Talk to Personal Guru', hint: 'Room', run: () => goRoom('guru') },
    { label: 'Open Writing Archive', hint: 'Room', run: () => goRoom('writing') },
    { label: 'Open Shelf & Sound Room', hint: 'Room', run: () => goRoom('reading') },
    { label: 'Start 25m on Top Priority Chapter', hint: 'Timer', run: () => focusOnChapter((computeSnapshot().needsPyq[0] || state.syllabus[1]).id, 25) },
    { label: 'Play Dm9 Nocturne + Soft Rain', hint: 'Audio', run: () => { playChord('Dm9'); setRainVolume(30); } },
    { label: 'Mute All Audio', hint: 'Audio', run: muteAllAudio },
    { label: 'Lighting: Midnight Lamp', hint: 'Atmo', run: () => setAtmo('midnight') },
    { label: 'Lighting: Dusk Rooftop', hint: 'Atmo', run: () => setAtmo('dusk') },
    { label: 'Lighting: Monsoon Mist', hint: 'Atmo', run: () => setAtmo('monsoon') },
    { label: 'Lighting: Morning Paper', hint: 'Atmo', run: () => setAtmo('morning') },
    ...DATA.pieces.map((p, i) => ({ label: `Read: ${p.title}`, hint: p.categoryLabel, run: () => { goRoom('writing'); wFilter = 'all'; wSearch = ''; renderWriting(); openDrawer(i); } }))
  ];

  function renderCmdList(q = '') {
    const query = q.trim().toLowerCase();
    const list = ACTIONS.filter(a => !query || a.label.toLowerCase().includes(query) || a.hint.toLowerCase().includes(query));
    $('cmd-list').innerHTML = list.map((a, i) => `<button type="button" class="cmd-item" data-cmd="${i}"><span>${a.label}</span><span>${a.hint}</span></button>`).join('') || `<div style="padding:18px; text-align:center; font-size:13px; color:var(--subtle);">No matches</div>`;
    document.querySelectorAll('[data-cmd]').forEach(b => b.addEventListener('click', () => {
      closeCmd();
      list[Number(b.dataset.cmd)].run();
    }));
  }
  function openCmd() { $('cmd-input').value = ''; renderCmdList(); $('cmd-backdrop').classList.add('open'); setTimeout(() => $('cmd-input').focus(), 40); }
  function closeCmd() { $('cmd-backdrop').classList.remove('open'); }
  $('cmd-open-btn').addEventListener('click', openCmd);
  $('cmd-backdrop').addEventListener('click', (e) => { if (e.target === $('cmd-backdrop')) closeCmd(); });
  $('cmd-input').addEventListener('input', (e) => renderCmdList(e.target.value));
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); $('cmd-backdrop').classList.contains('open') ? closeCmd() : openCmd(); }
    if (e.key === 'Escape') { closeCmd(); $('reader-backdrop').classList.remove('open'); }
  });

  // Reset local demo data
  $('reset-demo-btn').addEventListener('click', () => {
    try { localStorage.removeItem(STORE_KEY); } catch (e) {}
    location.reload();
  });

  // Boot
  setAtmo(state.atmo || 'midnight', true);
  setBgMode(state.bgMode || 'harmonics');
  syncRainUI();
  syncSoundHeader();
  populateChapterSelects();
  renderMetrics();
  renderSyllabus();
  renderPlan();
  renderMocks();
  renderTimerUI();
  renderGuruContext();
  renderChat();
  renderWriting();
  renderCompass();
  renderBooks();
  requestAnimationFrame(frame);
})();
