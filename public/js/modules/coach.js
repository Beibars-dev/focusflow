/**
 * AI Coach Module — Context-aware productivity tips with typewriter effect
 */
import { $, LS, todayStr } from '../utils.js';

const Coach = {
  tips: {
    lowStreak: [
      "Starting is the hardest part. One session today builds tomorrow's habit. 💪",
      "Every expert was once a beginner. Your streak starts now!",
      "Don't count the days — make the days count. Let's begin.",
      "A 1% improvement daily leads to 37x growth in a year.",
      "Your future self will thank you for this session. Go!",
      "The secret of getting ahead is getting started. — Mark Twain"
    ],
    manySessions: [
      "You've been crushing it! Remember to hydrate and stretch. 🧘",
      "Impressive focus today! A short walk can boost creativity 40%.",
      "Great productivity! Studies show breaks prevent burnout. Take one.",
      "You're on fire today! 🔥 But rest is productive too.",
      "Amazing discipline! Consider a longer break to recharge fully.",
      "High output day! Protect your energy for tomorrow too."
    ],
    taskPileup: [
      "Many tasks? Pick the ONE that matters most and start there.",
      "Feeling overwhelmed? Break big tasks into smaller steps. 📝",
      "Use the 2-minute rule: if it takes <2 min, do it now.",
      "Prioritize by impact, not urgency. Focus on what moves the needle.",
      "Too many tasks? Try time-blocking: assign tasks to time slots.",
      "Delegate or delete tasks that don't align with your goals."
    ],
    evening: [
      "It's getting late. Wind down with a light task or journaling. 🌙",
      "Evening mode: avoid screens 30 min before bed for better sleep.",
      "Late-night work has diminishing returns. Rest well, rise strong.",
      "Consider planning tomorrow's priorities and calling it a night.",
      "Your brain consolidates learning during sleep. Rest up! 😴",
      "Evening tip: light stretching or reading before bed improves recovery."
    ],
    general: [
      "Try the 'two-minute rule': start with just 2 minutes of focus.",
      "Studies show natural light boosts productivity by 15%. Open those blinds!",
      "Background music at 60-70 BPM can enhance concentration. 🎵",
      "Batch similar tasks together to reduce context-switching costs.",
      "Every completed Pomodoro is a small win. Celebrate them! 🎉",
      "The Pomodoro Technique was invented by Francesco Cirillo in the late 1980s."
    ]
  },
  init() { this.generate(); $('#newTipBtn').addEventListener('click', () => this.generate()) },
  generate() {
    const daily = LS.get('daily') || {}; const today = todayStr();
    const td = daily[today] || { sessions: 0 }; const streak = LS.get('streak') || 0;
    const tasks = LS.get('tasks') || []; const pending = tasks.filter(t => !t.done).length;
    const hour = new Date().getHours();
    let pool;
    if (hour >= 20) pool = this.tips.evening;
    else if (td.sessions >= 6) pool = this.tips.manySessions;
    else if (pending >= 5) pool = this.tips.taskPileup;
    else if (streak < 2) pool = this.tips.lowStreak;
    else pool = this.tips.general;
    this.typewrite(pool[Math.floor(Math.random() * pool.length)]);
  },
  typewrite(msg) {
    const el = $('#coachMessage'); el.innerHTML = ''; let i = 0;
    const span = document.createElement('span'); span.className = 'typewriter'; el.appendChild(span);
    const iv = setInterval(() => {
      if (i < msg.length) { span.textContent += msg[i]; i++ }
      else { clearInterval(iv); span.classList.remove('typewriter') }
    }, 25);
  }
};

export default Coach;
