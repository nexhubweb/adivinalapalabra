// ---------------------------------------------
//  game.js  –  logica principal del juego
// ---------------------------------------------

// Radio del arco del timer (debe coincidir con el SVG en index.html)
const TIMER_RADIUS = 35;
const CIRC = 2 * Math.PI * TIMER_RADIUS;   // ≈ 219.9

const checkicon = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"><path fill="currentColor" d="m9.55 18l-5.7-5.7l1.425-1.425L9.55 15.15l9.175-9.175L20.15 7.4z"/></svg>';
const skipicon = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 16 16"><path fill="currentColor" d="M16 3.5a.5.5 0 0 0-1 0v5.89l-.048-.108l-.026-.061l-.065-.143l-.095-.196a10.3 10.3 0 0 0-1.521-2.222c-1.49-1.66-3.4-2.67-5.75-2.67c-3.54 0-6.06 1.8-7.46 5.31a.5.5 0 1 0 .929.37c1.26-3.15 3.41-4.69 6.54-4.69c2.03 0 3.69.87 5 2.33a9 9 0 0 1 1.398 2.06l.097.209l.165.397h-5.66a.5.5 0 0 0 0 1h7a.5.5 0 0 0 .5-.5V3.472z"/></svg>';
const timericon = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" d="M9 2.75h6M12 9.5v4"/><circle cx="12" cy="13.5" r="7.75"/><path stroke-linecap="round" d="m19.75 5.818l-2.236 2.236"/></g></svg>';
const pauseicon = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"><path fill="currentColor" d="M14 19V5h4v14zm-8 0V5h4v14z"/></svg>';
const palyicon = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"><path fill="currentColor" d="M8 5.14v14l11-7z"/></svg>';
const fullscreenicon = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 4v3a2 2 0 0 1-2 2H4m11 11v-3a2 2 0 0 1 2-2h3m0-6h-3a2 2 0 0 1-2-2V4M4 15h3a2 2 0 0 1 2 2v3"/></svg>';
const exitfullscreenicon = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M4 9V6a2 2 0 0 1 2-2h3m11 11v3a2 2 0 0 1-2 2h-3m0-16h3a2 2 0 0 1 2 2v3M9 20H6a2 2 0 0 1-2-2v-3"/></svg>';
const righticon = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"><path fill="currentColor" d="M16.175 13H4v-2h12.175l-5.6-5.6L12 4l8 8l-8 8l-1.425-1.4z"/></svg>';
const lefticon = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"><path fill="currentColor" d="m7.825 13l4.9 4.9q.3.3.288.7t-.313.7q-.3.275-.7.288t-.7-.288l-6.6-6.6q-.15-.15-.213-.325T4.426 12t.063-.375t.212-.325l6.6-6.6q.275-.275.688-.275t.712.275q.3.3.3.713t-.3.712L7.825 11H19q.425 0 .713.288T20 12t-.288.713T19 13z"/></svg>';

const fireicon = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 128 128"><radialGradient id="IconifyId19de9aa94438f77052" cx="68.884" cy="124.296" r="70.587" gradientTransform="matrix(-1 -.00434 -.00713 1.6408 131.986 -79.345)" gradientUnits="userSpaceOnUse"><stop offset=".314" stop-color="#FF9800"/><stop offset=".662" stop-color="#FF6D00"/><stop offset=".972" stop-color="#F44336"/></radialGradient><path fill="url(#IconifyId19de9aa94438f77052)" d="M35.56 40.73c-.57 6.08-.97 16.84 2.62 21.42c0 0-1.69-11.82 13.46-26.65c6.1-5.97 7.51-14.09 5.38-20.18c-1.21-3.45-3.42-6.3-5.34-8.29c-1.12-1.17-.26-3.1 1.37-3.03c9.86.44 25.84 3.18 32.63 20.22c2.98 7.48 3.2 15.21 1.78 23.07c-.9 5.02-4.1 16.18 3.2 17.55c5.21.98 7.73-3.16 8.86-6.14c.47-1.24 2.1-1.55 2.98-.56c8.8 10.01 9.55 21.8 7.73 31.95c-3.52 19.62-23.39 33.9-43.13 33.9c-24.66 0-44.29-14.11-49.38-39.65c-2.05-10.31-1.01-30.71 14.89-45.11c1.18-1.08 3.11-.12 2.95 1.5"/><radialGradient id="IconifyId19de9aa94438f77053" cx="64.921" cy="54.062" r="73.86" gradientTransform="matrix(-.0101 .9999 .7525 .0076 26.154 -11.267)" gradientUnits="userSpaceOnUse"><stop offset=".214" stop-color="#FFF176"/><stop offset=".328" stop-color="#FFF27D"/><stop offset=".487" stop-color="#FFF48F"/><stop offset=".672" stop-color="#FFF7AD"/><stop offset=".793" stop-color="#FFF9C4"/><stop offset=".822" stop-color="#FFF8BD" stop-opacity=".804"/><stop offset=".863" stop-color="#FFF6AB" stop-opacity=".529"/><stop offset=".91" stop-color="#FFF38D" stop-opacity=".209"/><stop offset=".941" stop-color="#FFF176" stop-opacity="0"/></radialGradient><path fill="url(#IconifyId19de9aa94438f77053)" d="M76.11 77.42c-9.09-11.7-5.02-25.05-2.79-30.37c.3-.7-.5-1.36-1.13-.93c-3.91 2.66-11.92 8.92-15.65 17.73c-5.05 11.91-4.69 17.74-1.7 24.86c1.8 4.29-.29 5.2-1.34 5.36c-1.02.16-1.96-.52-2.71-1.23a16.1 16.1 0 0 1-4.44-7.6c-.16-.62-.97-.79-1.34-.28c-2.8 3.87-4.25 10.08-4.32 14.47C40.47 113 51.68 124 65.24 124c17.09 0 29.54-18.9 19.72-34.7c-2.85-4.6-5.53-7.61-8.85-11.88"/></svg>';
const rayoicon = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 64 64"><path fill="#fbb11c" d="M43.4.159L12.06 28.492l24.31 7.538L18.12 64l35.26-33.426l-18.978-8.464z"/></svg>';

// -- Estado global ----------------------------------------------
const state = {
  selectedCats: [],
  chosenTime:   30,
  chosenCount:  15,
  gameMode:     'classic',   // 'classic' | 'teams'
  opts: {
    sound: true,
    hide:  true,
  },

  // runtime
  deck:         [],
  currentIdx:   0,
  score:        0,
  skipped:      0,
  timeouts:     0,
  teamScores:   [0, 0],
  currentTeam:  0,             // 0 = Equipo A, 1 = Equipo B
  timerInterval: null,
  timeLeft:     30,
  paused:       false,
  roundResults: [],
  waitingNext:  false,
  streak:       0,
  wordHidden:   false,
  fromTimeout:  false,
};

// -- Atajos DOM -------------------------------------------------
const $ = id => document.getElementById(id);
const GS = $('game');   // referencia a la pantalla de juego

// -- Configuracion de intro -------------------------------------

/** Genera los chips de categoria dinamicamente */
function initCategoryChips() {
  Object.keys(WORDS).forEach(cat => {
    const btn = document.createElement('button');
    btn.className   = 'chip';
    btn.textContent = cat;
    btn.dataset.cat = cat;
    btn.addEventListener('click', () => toggleCat(cat, btn));
    $('catChips').appendChild(btn);
  });
}

function initTimeChips() {
  $('timeChips').querySelectorAll('.chip').forEach(b =>
    b.addEventListener('click', () => {
      $('timeChips').querySelectorAll('.chip').forEach(x => x.classList.remove('on'));
      b.classList.add('on');
      state.chosenTime = parseInt(b.dataset.t, 10);
    })
  );
}

function initCountChips() {
  $('countChips').querySelectorAll('.chip').forEach(b =>
    b.addEventListener('click', () => {
      $('countChips').querySelectorAll('.chip').forEach(x => x.classList.remove('on'));
      b.classList.add('on');
      state.chosenCount = parseInt(b.dataset.c, 10);
    })
  );
}

function toggleCat(cat, btn) {
  const i = state.selectedCats.indexOf(cat);
  if (i === -1) { state.selectedCats.push(cat); btn.classList.add('on'); }
  else          { state.selectedCats.splice(i, 1); btn.classList.remove('on'); }
  $('btnStart').disabled = state.selectedCats.length === 0;
}

function setMode(m) {
  state.gameMode = m;
  $('modeClassic').className = 'chip' + (m === 'classic' ? ' on' : '');
  $('modeTeams').className   = 'chip' + (m === 'teams'   ? ' on' : '');
  $('teamsConfig').style.display = m === 'teams' ? 'block' : 'none';
}

// -- Utilidades -------------------------------------------------

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  $(id).classList.add('active');
}

function updateArc(pct) {
  $('timerArc').style.strokeDashoffset = CIRC * (1 - pct);
  const urgent = pct < 0.3;
  $('timerArc').style.stroke  = urgent ? '#e05c5c' : '#f5c842';
  $('timerNum').style.color   = urgent ? '#e05c5c' : 'var(--text)';
}

function setDots(d) {
  $('diffRow').querySelectorAll('.ddot')
    .forEach((dot, i) => dot.classList.toggle('on', i < d));
  $('diffLbl').textContent = DIFF_LABELS[d] || '';
}

/** Flash de fondo: 'red' o 'grn' */
function flash(type) {
  const el = $('flashEl');
  el.className = 'flash';
  void el.offsetWidth;                // reflow para reiniciar animacion
  el.className = 'flash ' + type;
}

function doShake(el) {
  el.classList.remove('do-shake');
  void el.offsetWidth;
  el.classList.add('do-shake');
  setTimeout(() => el.classList.remove('do-shake'), 400);
}

function updateStreak() {
  const el = $('streakBar');
  if (state.streak < 2) { el.className = 'streak-bar hidden'; return; }
  const fire = state.streak >= 5 ? fireicon : rayoicon;
  el.className = 'streak-bar';
  el.innerHTML =
    Array(Math.min(state.streak, 6)).fill('<div class="sdot"></div>').join('') +
    `<span style="font-size:14px;margin:0 2px">${fire}</span>` +
    `<span>${state.streak} seguidas!</span>`;
  el.classList.remove('do-bounce');
  void el.offsetWidth;
  el.classList.add('do-bounce');
}

// -- UI de equipos ----------------------------------------------

function refreshTeams() {
  const nA = $('teamAInput').value || 'Equipo A';
  const nB = $('teamBInput').value || 'Equipo B';
  $('tsbAName').textContent  = nA;
  $('tsbBName').textContent  = nB;
  $('tsbAScore').textContent = state.teamScores[0];
  $('tsbBScore').textContent = state.teamScores[1];
  $('tsbA').classList.toggle('active', state.currentTeam === 0);
  $('tsbB').classList.toggle('active', state.currentTeam === 1);
  $('tsbATurn').innerHTML = state.currentTeam === 0 ? (lefticon + ' dibujando') : '';
  $('tsbBTurn').innerHTML = state.currentTeam === 1 ? (' dibujando' + righticon) : '';
}

// -- Confetti ---------------------------------------------------

function launchConfetti() {
  const canvas = $('confettiC');
  canvas.style.display = 'block';
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
  const ctx    = canvas.getContext('2d');
  const colors = ['#f5c842','#6fcf72','#5b9cf6','#e05c5c','#f0ede8','#c084fc','#fb923c'];
  const pieces = Array.from({ length: 160 }, () => ({
    x: Math.random() * canvas.width,
    y: -20,
    w: 7 + Math.random() * 9,
    h: 5 + Math.random() * 7,
    r: Math.random() * 360,
    dr: (Math.random() - 0.5) * 14,
    vy: 2.5 + Math.random() * 5,
    vx: (Math.random() - 0.5) * 4,
    color: colors[Math.floor(Math.random() * colors.length)],
    op: 1,
  }));
  let frame = 0;
  (function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      p.y += p.vy; p.x += p.vx; p.r += p.dr;
      if (p.y > canvas.height * 0.65) p.op -= 0.014;
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.op);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.r * Math.PI / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    if (++frame < 200) requestAnimationFrame(draw);
    else canvas.style.display = 'none';
  })();
}

// -- Logica del juego -------------------------------------------

function buildDeck() {
  let pool = [];
  state.selectedCats.forEach(cat =>
    WORDS[cat].forEach(item => pool.push({ ...item, cat }))
  );
  state.deck = shuffle(pool).slice(0, Math.min(state.chosenCount, pool.length));
}

function startGame() {
  initAudio();   // desbloquear AudioContext tras gesto del usuario

  buildDeck();
  Object.assign(state, {
    currentIdx:   0,
    score:        0,
    skipped:      0,
    timeouts:     0,
    streak:       0,
    teamScores:   [0, 0],
    currentTeam:  0,
    roundResults: [],
    waitingNext:  false,
    paused:       false,
  });

  $('wordTotal').textContent = state.deck.length;
  ['stC', 'stS', 'stT'].forEach(id => $(id).textContent = '0');

  const tm = state.gameMode === 'teams';
  $('teamsBar').style.display = tm ? 'grid' : 'none';
  $('ticker').style.display   = tm ? 'none' : 'flex';
  if (tm) refreshTeams();

  $('hideHint').style.display = state.opts.hide ? '' : 'none';

  showScreen('game');
  loadWord(0);
}

function loadWord(idx) {
  if (idx >= state.deck.length) { endGame(); return; }

  clearInterval(state.timerInterval);
  Object.assign(state, {
    waitingNext: false,
    paused:      false,
    wordHidden:  false,
    fromTimeout: false,
  });

  const item = state.deck[idx];
  $('wordIndex').textContent = idx + 1;
  $('catTag').textContent    = item.cat;
  setDots(item.d);

  // Color de borde segun equipo
  const card = $('wordCard');
  card.className = 'word-card';
  if (state.gameMode === 'teams')
    card.classList.add(state.currentTeam === 0 ? 'c-ta' : 'c-tb');

  // Animar palabra
  const mw = $('mainWord');
  mw.classList.add('anim-out');
  mw.classList.remove('blurred');
  setTimeout(() => {
    mw.textContent = item.w.toUpperCase();
    mw.classList.remove('anim-out');
  }, 185);

  // Resetear botones al estado normal
  setButtons('normal');

  $('pauseBtn').innerHTML  = pauseicon;
  $('btnPause').innerHTML  = pauseicon;

  state.timeLeft = state.chosenTime;
  $('timerNum').textContent  = state.timeLeft;
  updateArc(1);
  startTimer();
}

/**
 * Controla que botones se muestran.
 * @param {'normal'|'timeout'|'next'} mode
 */
function setButtons(mode) {
  const ok = $('btnOk'), sk = $('btnSk'), wr = $('btnWr'), nx = $('btnNx');
  // ocultar todos primero
  [ok, sk, wr, nx].forEach(b => b.style.display = 'none');

  if (mode === 'normal') {
    ok.style.display = '';
    ok.innerHTML   = checkicon + ' Correcto';
    ok.classList.remove('full-width');
    sk.style.display = '';
  } else if (mode === 'timeout') {
    // Tiempo agotado: los dos botones de juicio ocupan todo el ancho
    ok.style.display  = '';
    ok.innerHTML    = checkicon + ' Lo adivinaron';
    ok.classList.add('full-width');   // clase CSS que fuerza grid-column: 1/-1
    wr.style.display  = '';
  } else if (mode === 'next') {
    nx.style.display = '';
    ok.innerHTML   = checkicon + ' Correcto';
    ok.classList.remove('full-width');
  }
}

function startTimer() {
  state.timerInterval = setInterval(() => {
    if (state.paused) return;

    state.timeLeft--;
    $('timerNum').textContent = state.timeLeft;
    updateArc(state.timeLeft / state.chosenTime);

    if (state.timeLeft <= 5 && state.timeLeft > 0) {
      state.timeLeft <= 3 ? sndUrgent() : sndTick();
      doShake($('timerNum'));
    }
    if (state.timeLeft <= 0) {
      clearInterval(state.timerInterval);
      onTimeout();
    }
  }, 1000);
}

function onTimeout() {
  sndAlarm();
  flash('red');
  state.fromTimeout  = true;
  state.waitingNext  = true;
  setButtons('timeout');
}

function doCorrect() {
  clearInterval(state.timerInterval);
  sndSuccess();
  flash('grn');
  state.score++;
  state.streak++;
  $('stC').textContent = state.score;
  if (state.gameMode === 'teams') {
    state.teamScores[state.currentTeam]++;
    refreshTeams();
  }
  state.roundResults.push({
    word: state.deck[state.currentIdx].w,
    cat:  state.deck[state.currentIdx].cat,
    result: 'correct',
    team: state.currentTeam,
  });
  updateStreak();
  showNext();
}

function doSkip() {
  clearInterval(state.timerInterval);
  sndSkip();
  state.streak = 0;
  state.skipped++;
  $('stS').textContent = state.skipped;
  state.roundResults.push({
    word: state.deck[state.currentIdx].w,
    cat:  state.deck[state.currentIdx].cat,
    result: 'skip',
    team: state.currentTeam,
  });
  updateStreak();
  showNext();
}

function doWrong() {
  sndWrong();
  flash('red');
  state.streak = 0;
  state.timeouts++;
  $('stT').textContent = state.timeouts;
  state.roundResults.push({
    word: state.deck[state.currentIdx].w,
    cat:  state.deck[state.currentIdx].cat,
    result: 'timeout',
    team: state.currentTeam,
  });
  updateStreak();
  showNext();
}

function showNext() {
  state.waitingNext   = true;
  state.fromTimeout   = false;
  setButtons('next');
  if (state.gameMode === 'teams') {
    state.currentTeam = 1 - state.currentTeam;
    refreshTeams();
  }
}

function togglePause() {
  if (state.waitingNext) return;
  state.paused = !state.paused;
  const ico = state.paused ? palyicon : pauseicon;
  $('pauseBtn').innerHTML = ico;
  $('btnPause').innerHTML = ico;
  $('mainWord').classList.toggle('blurred', state.paused);
}

function endGame() {
  clearInterval(state.timerInterval);

  $('finalScore').textContent = state.score;
  $('rC').textContent = state.score;
  $('rS').textContent = state.skipped;
  $('rT').textContent = state.timeouts;

  const tm = state.gameMode === 'teams';
  $('resTeams').style.display = tm ? 'grid' : 'none';
  if (tm) {
    const nA = $('teamAInput').value || 'Equipo A';
    const nB = $('teamBInput').value || 'Equipo B';
    $('rtbAName').textContent  = nA;
    $('rtbBName').textContent  = nB;
    $('rtbAScore').textContent = state.teamScores[0];
    $('rtbBScore').textContent = state.teamScores[1];
    if      (state.teamScores[0] > state.teamScores[1]) { $('rtbA').classList.add('winner'); $('crownA').style.visibility = ''; }
    else if (state.teamScores[1] > state.teamScores[0]) { $('rtbB').classList.add('winner'); $('crownB').style.visibility = ''; }
  }

  $('recapPanel').innerHTML = state.roundResults.map(r => `
    <div class="recap-row">
      <div><span class="rw">${r.word}</span> <span class="rc">— ${r.cat}</span></div>
      <span class="${r.result === 'correct' ? 'bok' : 'bno'}">
        ${r.result === 'correct' ? (checkicon + ' Correcto') : r.result === 'skip' ? (skipicon + ' Salto') : (timericon + ' Tiempo')}
      </span>
    </div>`).join('');

  showScreen('results');

  if (state.score / state.deck.length >= 0.5) {
    setTimeout(launchConfetti, 350);
    sndSuccess();
    setTimeout(sndSuccess, 420);
  }
}

// -- Eventos ----------------------------------------------------

function initEvents() {
  $('btnStart').addEventListener('click', startGame);

  $('btnOk').addEventListener('click', () => doCorrect());
  $('btnSk').addEventListener('click', () => doSkip());
  $('btnWr').addEventListener('click', () => doWrong());
  $('btnNx').addEventListener('click', () => { state.currentIdx++; loadWord(state.currentIdx); });

  $('btnExit').addEventListener('click', () => {
    clearInterval(state.timerInterval);
    showScreen('intro');
  });
  $('btnAgain').addEventListener('click', () => showScreen('intro'));

  $('pauseBtn').addEventListener('click', togglePause);
  $('btnPause').addEventListener('click', togglePause);

  $('modeClassic').addEventListener('click', () => setMode('classic'));
  $('modeTeams').addEventListener('click',   () => setMode('teams'));

  $('optSound').addEventListener('click', function () {
    state.opts.sound = !state.opts.sound;
    this.classList.toggle('on', state.opts.sound);
  });
  $('optHide').addEventListener('click', function () {
    state.opts.hide = !state.opts.hide;
    this.classList.toggle('on', state.opts.hide);
  });

  // Tap en la palabra para ocultar
  $('mainWord').addEventListener('click', () => {
    if (!state.opts.hide || state.waitingNext) return;
    state.wordHidden = !state.wordHidden;
    $('mainWord').classList.toggle('blurred', state.wordHidden);
  });

  // Pantalla completa
  $('btnFS').addEventListener('click', () => {
    if (!document.fullscreenElement)
      document.documentElement.requestFullscreen().catch(() => {});
    else
      document.exitFullscreen().catch(() => {});
  });
  document.addEventListener('fullscreenchange', () => {
    $('btnFS').innerHTML = document.fullscreenElement ? fullscreenicon : exitfullscreenicon;
  });

  // Atajos de teclado
  document.addEventListener('keydown', e => {
    if (!GS.classList.contains('active')) return;

    if (e.key === ' ' || e.key === 'ArrowRight') {
      e.preventDefault();
      if (state.waitingNext && $('btnNx').style.display !== 'none') {
        state.currentIdx++;
        loadWord(state.currentIdx);
      }
    }
    if (e.key === 'ArrowUp' || e.key === 'Enter') {
      e.preventDefault();
      if (!state.waitingNext) doCorrect();
      else if ($('btnOk').style.display !== 'none') $('btnOk').click();
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!state.waitingNext) doSkip();
      else if ($('btnWr').style.display !== 'none') doWrong();
    }
    if (e.key === 'p' || e.key === 'P') togglePause();
    if (e.key === 'f' || e.key === 'F') $('btnFS').click();
  });
}

// -- Arranque ---------------------------------------------------

document.addEventListener('DOMContentLoaded', () => {
  initCategoryChips();
  initTimeChips();
  initCountChips();
  initEvents();
});
