/**
 * app.js — Main Application Entry Point
 * Imports all modules and orchestrates initialization
 */
import { $, LS } from './utils.js';

// Core modules
import Demo from './modules/demo.js';
import Clock from './modules/clock.js';
import XP from './modules/xp.js';
import Timer from './modules/timer.js';
import Tasks from './modules/tasks.js';
import Habits from './modules/habits.js';
import Stats from './modules/stats.js';
import Heatmap from './modules/heatmap.js';
import Coach from './modules/coach.js';
import Quotes from './modules/quotes.js';

// Premium features
import Workouts from './modules/workouts.js';
import AmbientSounds from './modules/ambient.js';
import Weather from './modules/weather.js';
import FocusMode from './modules/focus-mode.js';

// Auth & Sync
import Auth from './auth/auth.js';
import DataSync from './auth/data-sync.js';

// ---- How It Works Toggle ----
const HowItWorks = {
  init() {
    $('#howToggle').addEventListener('click', () => {
      $('#howToggle').classList.toggle('open');
      $('#howContent').classList.toggle('show');
    });
  }
};

// ---- App Initializer (called by Auth after login) ----
let started = false;

export function startApp() {
  if (started) return;
  started = true;

  // 1. Seed demo data if needed
  Demo.init();

  // 2. UI modules
  Clock.init();
  XP.init();

  // 3. Core features
  Timer.init();
  Tasks.init();
  Habits.init();
  Stats.init();
  Heatmap.init();

  // 4. Content
  Coach.init();
  Quotes.init();

  // 5. Premium features
  Workouts.init();
  AmbientSounds.init();
  Weather.init();

  // 6. Utility
  FocusMode.init();
  HowItWorks.init();
  DataSync.init();

  // 7. Reset button
  $('#resetBtn').addEventListener('click', () => {
    LS.clear(); location.reload();
  });
}

// ---- Initialize Auth on DOM ready ----
document.addEventListener('DOMContentLoaded', () => {
  Auth.init();
});
