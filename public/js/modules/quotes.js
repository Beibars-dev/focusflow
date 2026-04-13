/**
 * Quotes Module — Motivational quote banner
 */
import { $ } from '../utils.js';

const Quotes = {
  list: [
    '"The only way to do great work is to love what you do." — Steve Jobs',
    '"Simplicity is the ultimate sophistication." — Leonardo da Vinci',
    '"Imagination is more important than knowledge." — Albert Einstein',
    '"The best time to plant a tree was 20 years ago. The second best time is now." — Chinese Proverb',
    '"It does not matter how slowly you go as long as you do not stop." — Confucius',
    '"The mind is everything. What you think you become." — Buddha',
    '"Strive not to be a success, but rather to be of value." — Albert Einstein',
    '"In the middle of difficulty lies opportunity." — Albert Einstein',
    '"The secret of change is to focus all your energy on building the new." — Socrates',
    '"Small daily improvements lead to stunning results." — Robin Sharma'
  ],
  init() { this.show() },
  show() { $('#quoteBanner').textContent = this.list[Math.floor(Math.random() * this.list.length)] }
};

export default Quotes;
