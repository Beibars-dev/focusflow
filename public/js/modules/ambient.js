/**
 * Ambient Sounds Module — Procedural audio via Web Audio API
 */
import { $, $$ } from '../utils.js';

const AmbientSounds = {
  ctx: null, nodes: {}, vizBars: [], vizInterval: null,
  init() {
    const viz = $('#ambientViz');
    for (let i = 0; i < 24; i++) {
      const b = document.createElement('div'); b.className = 'ambient-viz-bar'; b.style.height = '2px';
      viz.appendChild(b); this.vizBars.push(b);
    }
    $('#ambientToggle').addEventListener('click', () => {
      $('#ambientPlayer').classList.toggle('expanded');
    });
    $$('.ambient-ch input[type=range]').forEach(slider => {
      slider.addEventListener('input', () => {
        const ch = slider.closest('.ambient-ch').dataset.sound;
        this.setChannel(ch, slider.value / 100);
      });
    });
  },
  ensureCtx() {
    if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (!this.vizInterval) this.vizInterval = setInterval(() => this.animateViz(), 100);
  },
  setChannel(name, vol) {
    this.ensureCtx();
    if (vol === 0) {
      if (this.nodes[name]) {
        this.nodes[name].gain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.1);
        setTimeout(() => { try { this.nodes[name].src.stop(); delete this.nodes[name] } catch {} }, 200);
      }
      return;
    }
    if (!this.nodes[name]) this.createNoise(name);
    this.nodes[name].gain.gain.setTargetAtTime(vol * 0.5, this.ctx.currentTime, 0.1);
  },
  createNoise(name) {
    const buf = this.ctx.createBuffer(2, this.ctx.sampleRate * 4, this.ctx.sampleRate);
    const configs = { rain: { lp: 3000, hp: 400 }, fire: { lp: 800, hp: 60 }, wind: { lp: 1200, hp: 100 }, waves: { lp: 600, hp: 40 }, cafe: { lp: 4000, hp: 200 } };
    const cfg = configs[name] || configs.rain;
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      let b0 = 0, b1 = 0;
      for (let i = 0; i < d.length; i++) {
        const w = Math.random() * 2 - 1;
        if (name === 'waves') { const phase = i / this.ctx.sampleRate; d[i] = w * 0.3 * (0.5 + 0.5 * Math.sin(phase * 0.4 * Math.PI)) }
        else if (name === 'fire') { b0 = 0.99 * b0 + 0.01 * w; d[i] = b0 * 10 }
        else { b0 = 0.997 * b0 + 0.003 * w; b1 = 0.95 * b1 + 0.05 * w; d[i] = (b0 + b1) * 5 }
      }
    }
    const src = this.ctx.createBufferSource(); src.buffer = buf; src.loop = true;
    const gain = this.ctx.createGain(); gain.gain.value = 0;
    const lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = cfg.lp;
    const hp = this.ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = cfg.hp;
    src.connect(lp); lp.connect(hp); hp.connect(gain); gain.connect(this.ctx.destination);
    src.start(); this.nodes[name] = { src, gain };
  },
  animateViz() {
    const active = Object.keys(this.nodes).length > 0;
    this.vizBars.forEach(b => {
      b.style.height = active ? (Math.random() * 30 + 2) + 'px' : '2px';
      b.style.opacity = active ? 0.3 + Math.random() * 0.5 : 0.2;
    });
  }
};

export default AmbientSounds;
