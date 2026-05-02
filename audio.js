// ---------------------------------------------
//  audio.js  –  motor de sonido (Web Audio API)
// ---------------------------------------------

let _audioCtx = null;

/** Inicializa / devuelve el AudioContext (se llama tras un gesto del usuario) */
function initAudio() {
  if (!_audioCtx) {
    _audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return _audioCtx;
}

/**
 * Genera un tono simple.
 * @param {number} freq   – Frecuencia en Hz
 * @param {string} type   – Tipo de onda: 'sine' | 'square' | 'sawtooth' | 'triangle'
 * @param {number} dur    – Duracion en segundos
 * @param {number} vol    – Volumen maximo (0-1)
 * @param {number} delay  – Retraso desde ahora en segundos
 */
function tone(freq, type, dur, vol = 0.28, delay = 0) {
  if (!state.opts.sound) return;
  try {
    const ctx  = initAudio();
    const osc  = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type           = type;
    osc.frequency.value = freq;
    const t = ctx.currentTime + delay;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.start(t);
    osc.stop(t + dur + 0.05);
  } catch (e) { /* silencioso si el navegador bloquea */ }
}

// -- Sonidos del juego ------------------------------------------

/** Fanfarria de acierto (acorde ascendente) */
function sndSuccess() {
  tone(523,  'sine', 0.12, 0.24, 0.00);
  tone(659,  'sine', 0.12, 0.24, 0.10);
  tone(784,  'sine', 0.18, 0.28, 0.20);
  tone(1047, 'sine', 0.28, 0.26, 0.34);
}

/** Buzzer de fallo */
function sndWrong() {
  tone(200, 'sawtooth', 0.16, 0.22, 0.00);
  tone(160, 'sawtooth', 0.24, 0.18, 0.13);
}

/** Pitido suave al saltar */
function sndSkip() {
  tone(330, 'triangle', 0.10, 0.10);
}

/** Tick normal (segundos 4-5 antes de acabar) */
function sndTick() {
  tone(880, 'sine', 0.06, 0.13);
}

/** Tick urgente (ultimos 3 segundos) */
function sndUrgent() {
  tone(1100, 'square', 0.07, 0.11);
}

/** Alarma triple al llegar a cero */
function sndAlarm() {
  [0, 0.18, 0.36].forEach(d => tone(440, 'square', 0.14, 0.20, d));
}
