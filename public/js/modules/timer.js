/**
 * Timer Module — Pomodoro countdown engine
 */
import { $ } from '../utils.js';
import Stats from './stats.js';
import XP from './xp.js';
import Tasks from './tasks.js';
import Coach from './coach.js';
import Heatmap from './heatmap.js';

const Timer = {
  WORK: 25 * 60, SHORT: 5 * 60, LONG: 15 * 60, CIRCUMFERENCE: 628.32,
  state: 'idle', mode: 'work', remaining: 25 * 60, total: 25 * 60,
  sessionNum: 1, interval: null,
  init() {
    this.render(); this.renderProgress();
    $('#btnStart').addEventListener('click', () => this.start());
    $('#btnPause').addEventListener('click', () => this.pause());
    $('#btnReset').addEventListener('click', () => this.reset());
    $('#btnSkip').addEventListener('click', () => this.skip());
  },
  start() {
    if (this.state === 'running') return;
    this.state = 'running'; $('#btnStart').textContent = '▶ Running';
    this.interval = setInterval(() => {
      this.remaining--; this.render();
      if (this.remaining <= 0) this.complete();
    }, 1000);
  },
  pause() {
    if (this.state !== 'running') return;
    this.state = 'paused'; clearInterval(this.interval); $('#btnStart').textContent = '▶ Resume';
  },
  reset() {
    clearInterval(this.interval); this.state = 'idle';
    this.remaining = this.total; this.render(); $('#btnStart').textContent = '▶ Start';
  },
  skip() { clearInterval(this.interval); this.state = 'idle'; this.nextMode(); },
  complete() {
    clearInterval(this.interval); this.state = 'idle'; this.playChime();
    if (this.mode === 'work') {
      Stats.addSession(); XP.add(10); Tasks.incrementActive();
      this.sessionNum++; Coach.generate();
      if (this.sessionNum > 4) { this.sessionNum = 1; this.setMode('long') }
      else { this.setMode('short') }
    } else { this.setMode('work') }
    this.render(); this.renderProgress(); $('#btnStart').textContent = '▶ Start';
    Heatmap.render(); Stats.render();
  },
  nextMode() {
    if (this.mode === 'work') {
      this.sessionNum++;
      if (this.sessionNum > 4) { this.sessionNum = 1; this.setMode('long') }
      else { this.setMode('short') }
    } else { this.setMode('work') }
    this.render(); this.renderProgress(); $('#btnStart').textContent = '▶ Start';
  },
  setMode(m) {
    this.mode = m;
    this.total = m === 'work' ? this.WORK : m === 'short' ? this.SHORT : this.LONG;
    this.remaining = this.total;
    $('#timerFg').classList.toggle('break-mode', m !== 'work');
  },
  render() {
    const m = Math.floor(this.remaining / 60), s = this.remaining % 60;
    $('#timerDisplay').textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    const offset = this.CIRCUMFERENCE * (1 - this.remaining / this.total);
    $('#timerFg').style.strokeDashoffset = offset;
    const labels = { work: `Focus Session ${this.sessionNum} of 4`, short: 'Short Break ☕', long: 'Long Break 🌿' };
    $('#sessionLabel').textContent = labels[this.mode];
  },
  renderProgress() {
    const wrap = $('#sessionProgress'); wrap.innerHTML = '';
    for (let i = 1; i <= 4; i++) {
      const d = document.createElement('div');
      d.className = 'session-dot' + (i < this.sessionNum ? ' filled' : '');
      wrap.appendChild(d);
    }
  },
  playChime() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      [520, 660, 780].forEach((f, i) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.connect(g); g.connect(ctx.destination); o.frequency.value = f; o.type = 'sine';
        g.gain.setValueAtTime(0.15, ctx.currentTime + i * 0.18);
        g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.18 + 0.5);
        o.start(ctx.currentTime + i * 0.18); o.stop(ctx.currentTime + i * 0.18 + 0.5);
      });
    } catch {}
  }
};

export default Timer;
