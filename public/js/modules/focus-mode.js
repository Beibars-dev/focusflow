/**
 * Focus Mode Module — Full-screen distraction-free mode
 */
import { $ } from '../utils.js';

const FocusMode = {
  init() {
    $('#focusModeBtn').addEventListener('click', () => document.body.classList.toggle('focus-mode'));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') document.body.classList.remove('focus-mode') });
  }
};

export default FocusMode;
