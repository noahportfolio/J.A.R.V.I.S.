// Ponto de entrada: liga os módulos entre si.
import { startParticles } from './particles.js';
import { startHud } from './hud.js';
import { createVoice } from './voice.js';
import { loadProfile, saveProfile, cleanName } from './profile.js';
import { think } from './brain.js';
import { buildLayout } from './layout.js';

const $ = (id) => document.getElementById(id);
const state = {
  amp: 0,
  target: 0,
  talking: false,
  calmK: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.3 : 1,
};
buildLayout($('stage'));
const profile = loadProfile();
const voice = createVoice(state, { out: $('out'), status: $('st') });
let waterTimer = null;

const actions = {
  save: () => saveProfile(profile),
  calm: (on) => { state.calmK = on ? 0.3 : 1; },
  big: (on) => document.body.classList.toggle('big', on),
  water: (min) => {
    clearInterval(waterTimer);
    if (min > 0) {
      waterTimer = setInterval(
        () => voice.say(`Perdão a interrupção, ${profile.alias}, mas já passou da hora de beber água.`),
        min * 60000,
      );
    }
  },
};

function handle(text) {
  const q = text.trim();
  if (!q) return;
  $('q').value = '';
  voice.say(think(q, { profile, actions, cleanName }));
}

$('go').addEventListener('click', () => handle($('q').value));
$('q').addEventListener('keydown', (e) => { if (e.key === 'Enter') handle($('q').value); });
if (voice.canListen) $('mic').addEventListener('click', () => voice.listen(handle));
else $('mic').hidden = true;

startParticles($('c'), $('stage'), state);
startHud();
