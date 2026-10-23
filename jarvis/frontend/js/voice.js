// Fala (síntese) e escuta (reconhecimento). Controla state.talking para animar as partículas.
const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

export function createVoice(state, ui) {
  const synth = 'speechSynthesis' in window ? window.speechSynthesis : null;
  let voice = null, typer = null;

  const pickVoice = () => {
    const all = synth.getVoices();
    voice = all.find((v) => /pt-BR/i.test(v.lang)) || all.find((v) => /^pt/i.test(v.lang)) || null;
  };
  if (synth) { pickVoice(); synth.onvoiceschanged = pickVoice; }

  setInterval(() => { state.target = state.talking ? 0.35 + Math.random() * 0.65 : 0; }, 110);

  const idle = () => { state.talking = false; ui.status.textContent = 'SISTEMAS ONLINE'; };

  function say(text) {
    clearInterval(typer);
    ui.out.textContent = '';
    let i = 0;
    typer = setInterval(() => {
      ui.out.textContent = text.slice(0, ++i);
      if (i >= text.length) clearInterval(typer);
    }, 28);
    ui.status.textContent = 'RESPONDENDO';
    state.talking = true;
    if (!synth) { setTimeout(idle, text.length * 60); return; }
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'pt-BR';
    if (voice) u.voice = voice;
    u.rate = 1.02;
    u.onend = idle;
    u.onerror = idle;
    synth.speak(u);
  }

  function listen(onText) {
    if (!SpeechRec) return;
    const rec = new SpeechRec();
    rec.lang = 'pt-BR';
    rec.onresult = (e) => onText(e.results[0][0].transcript);
    rec.onend = () => { if (!state.talking) idle(); };
    ui.status.textContent = 'OUVINDO';
    rec.start();
  }

  return { say, listen, canListen: Boolean(SpeechRec) };
}
