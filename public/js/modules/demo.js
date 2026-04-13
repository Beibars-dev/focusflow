/**
 * Demo Data Seeder — Seeds sample data for first-time users
 */
import { LS, todayStr, dateOffset } from '../utils.js';
import Habits from './habits.js';

const Demo = {
  init() {
    if (LS.get('seeded')) return;
    // Sample tasks
    LS.set('tasks', [
      { id: 1, text: 'Design homepage wireframe', done: false, pomos: 3 },
      { id: 2, text: 'Write project proposal', done: true, pomos: 2 },
      { id: 3, text: 'Review pull requests', done: false, pomos: 1 }
    ]);
    // Sample daily data
    const daily = {}; const today = todayStr();
    daily[today] = { sessions: 3, minutes: 75 };
    for (let i = 1; i <= 5; i++) { daily[dateOffset(-i)] = { sessions: Math.ceil(Math.random() * 5 + 1), minutes: (Math.ceil(Math.random() * 5 + 1)) * 25 } }
    LS.set('daily', daily);
    LS.set('streak', 5);
    // Sample habits
    const habits = Habits.defaults.map((n, i) => ({ name: n, streak: i < 2 ? 3 : 0, lastDone: i < 2 ? today : null, doneToday: i < 2 }));
    LS.set('habits', habits);
    // XP
    LS.set('xp', { total: 30 });
    // Sample workouts
    LS.set('workouts', [
      { id: 1, type: '💪', name: 'Push-ups', sets: 3, reps: 15, weight: 0, date: today },
      { id: 2, type: '💪', name: 'Squats', sets: 4, reps: 12, weight: 40, date: today },
      { id: 3, type: '🏃', name: 'Running', sets: 1, reps: 1, weight: 0, date: dateOffset(-1) }
    ]);
    LS.set('seeded', true);
  }
};

export default Demo;
