// Painéis do HUD. Dados SIMULADOS por enquanto. Só textContent/CSSOM: nada de innerHTML (anti-XSS).
const $ = (id) => document.getElementById(id);
const pad = (n) => String(n).padStart(2, '0');
const between = (a, b) => a + Math.random() * (b - a);
const toHex = (bytes) => Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');

export function startHud() {
  let threats = 0, cleanup = 0;

  const clock = () => {
    const d = new Date();
    $('clk').textContent = `${d.getHours()}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
    $('mo').textContent = d.toLocaleDateString('pt-BR', { month: 'long' });
    $('dy').textContent = d.getDate();
    $('dt').textContent = d.toLocaleDateString('pt-BR', { weekday: 'long' });
  };

  const panels = () => {
    threats += Math.floor(Math.random() * 4);
    $('s1').textContent = `Ameaças: ${threats}`;
    $('b1').style.width = `${between(25, 95)}%`;
    $('b2').style.width = `${between(25, 95)}%`;
    $('s4').textContent = `Risco: ${Math.random() < 0.8 ? 'BAIXO' : 'MÉDIO'}`;
    cleanup = (cleanup + 7) % 101;
    $('e1').textContent = `Limpeza de cache ${cleanup}%`;
    $('b4').style.width = `${cleanup}%`;
    $('hex').textContent = toHex(crypto.getRandomValues(new Uint8Array(24)));
  };

  clock(); panels();
  setInterval(clock, 1000);
  setInterval(panels, 1200);
}
