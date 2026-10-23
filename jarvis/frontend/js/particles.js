// Cena em unidades da arte original (454 x 268), convertidas em pixels pelo tamanho do palco.
const TAU = Math.PI * 2, STEP = 0.8, cache = {};
const rgba = (al, white) => {
  const a = Math.round(al * 20) / 20, k = (white ? 'w' : 'c') + a;
  return (cache[k] ??= white ? `rgba(225,255,255,${a})` : `rgba(25,230,255,${a})`);
};

function scene(ox, oy, s, W, H) {
  const P = [], sz = Math.max(1, s * 0.42), X = (x) => ox + x * s, Y = (y) => oy + y * s;
  const cnt = (len) => Math.max(2, Math.ceil(len / STEP));
  const dot = (cx, cy, r, a, sp, al, j = 0.4, w = false) =>
    P.push({ cx: X(cx), cy: Y(cy), r: r * s, a, sp, j: j * s * 0.5, ph: Math.random() * TAU, ox: 0, oy: 0, sz, s: rgba(al, w) });
  const arc = (cx, cy, r, a0, a1, sp, al, j = 0.4, layers = 1, w = false) => {
    for (let l = 0; l < layers; l++) {
      const rr = r - l * 1.1, c = cnt(rr * Math.abs(a1 - a0));
      for (let i = 0; i < c; i++) dot(cx, cy, rr, a0 + ((a1 - a0) * i) / c, sp, al, j, w);
    }
  };
  const ring = (cx, cy, r, al, sp = 0, layers = 1, w = false) => arc(cx, cy, r, 0, TAU, sp, al, 0.4, layers, w);
  const radial = (cx, cy, r1, r2, a, sp, al, j = 0.3) => {
    const c = cnt(r2 - r1);
    for (let i = 0; i <= c; i++) dot(cx, cy, r1 + ((r2 - r1) * i) / c, a, sp, al, j);
  };
  const line = (x1, y1, x2, y2, al) => {
    const c = cnt(Math.hypot(x2 - x1, y2 - y1));
    for (let i = 0; i <= c; i++) dot(x1 + ((x2 - x1) * i) / c, y1 + ((y2 - y1) * i) / c, 0, Math.random() * TAU, 0, al, 0.3);
  };
  const poly = (pts, al) => pts.slice(1).forEach((p, i) => line(pts[i][0], pts[i][1], p[0], p[1], al));
  const box = (x, y, w, h, al) => poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], al);

  // ---- disco central
  const [cx, cy, R] = [230, 142, 103];
  ring(cx, cy, R, 0.8, 0.0004);
  ring(cx, cy, R - 3.5, 0.4, -0.0006, 2);
  for (let i = 0; i < 180; i++) radial(cx, cy, R - 11, R - (i % 5 ? 8.5 : 6), (i * TAU) / 180, 0.0004, 0.6, 0.2);
  ring(cx, cy, R * 0.9, 0.35, 0.0008);
  const N = 36, gap = 0.045;
  for (let i = 0; i < N; i++) { // anel de blocos retangulares
    const a0 = (i * TAU) / N + gap, a1 = ((i + 1) * TAU) / N - gap;
    radial(cx, cy, R * 0.64, R * 0.78, a0, 0.0007, 0.7);
    radial(cx, cy, R * 0.64, R * 0.78, a1, 0.0007, 0.7);
    arc(cx, cy, R * 0.64, a0, a1, 0.0007, 0.7, 0.3);
    arc(cx, cy, R * 0.78, a0, a1, 0.0007, 0.7, 0.3);
  }
  const M = 72, step = TAU / M, slant = step * 0.6, r0 = R * 0.47, r1 = R * 0.6;
  for (let i = 0; i < M; i++) { // dentes da turbina
    const a = i * step, c = cnt(r1 - r0) + 2;
    for (let k = 0; k <= c; k++) {
      const u = k / c;
      dot(cx, cy, r0 + (r1 - r0) * u, a + slant * u, 0.0035, 1 - u * 0.3, 0.3);
      dot(cx, cy, r1 - (r1 - r0) * u, a + slant + (step - slant) * u, 0.0035, 0.75 + u * 0.2, 0.3);
    }
  }
  arc(cx, cy, r0, 0, TAU, 0.0035, 1, 0.3, 3, true);
  arc(cx, cy, r0 - 4, 0, TAU, 0.0035, 0.6, 0.3, 2);
  ring(cx, cy, R * 0.4, 0.55, -0.002);
  arc(cx, cy, R * 0.34, 0, 4.6, 0.003, 0.8);
  arc(cx, cy, R * 0.27, 0.5, 5.8, -0.004, 0.7);
  ring(cx, cy, R * 0.13, 0.9, 0.003, 1, true);
  [[230, 45], [230, 243], [136, 106], [323, 100]].forEach(([x, y]) => { ring(x, y, 4.5, 0.9); dot(x, y, 0, 0, 0, 1, 0.3, true); });
  [128, 135, 142].forEach((y) => { box(118, y, 7, 4, 0.6); box(329, y, 7, 4, 0.6); });

  // ---- relógio (superior esquerdo)
  arc(46, 50, 30, -1.4, 4.6, 0.0003, 1, 0.3, 4);
  ring(46, 50, 22, 0.5, -0.001);
  arc(46, 50, 19, 0.4, 5, 0.002, 0.9);
  for (let i = 0; i < 60; i++) radial(46, 50, 33, i % 5 ? 34 : 36, (i * TAU) / 60, 0, 0.5, 0.2);
  line(10, 98, 75, 98, 0.4);
  ring(22, 92, 3.5, 0.9); ring(22, 103, 3.5, 0.9);
  arc(40, 133, 12, 0.3, 6, 0, 1, 0.3, 2); ring(40, 133, 8, 0.5);
  line(66, 121, 116, 121, 0.35);
  // ---- transmissão (inferior esquerdo)
  arc(66, 196, 21, 0.4, 5.6, 0.0003, 1, 0.3, 4); ring(66, 196, 13, 0.5, 0.001);
  line(8, 194, 44, 194, 0.5);

  // ---- reator (superior direito)
  const [rx, ry] = [385, 78];
  ring(rx, ry, 40, 1, 0.0005, 4); ring(rx, ry, 33, 0.45, -0.001);
  arc(rx, ry, 29, 0, 5.3, 0.002, 0.9, 0.3, 2); ring(rx, ry, 20, 0.5, 0.003);
  ring(rx, ry, 15, 1, 0, 2, true); ring(rx, ry, 10, 0.9, 0.004, 2, true);
  for (let i = 0; i < 140; i++) dot(rx, ry, Math.sqrt(Math.random()) * 14, Math.random() * TAU, 0.003, 0.9, 0.8, true);
  poly([[346, 66], [338, 66], [333, 56]], 0.6); poly([[346, 90], [338, 90], [338, 100]], 0.6);
  line(429, 60, 429, 146, 0.45);
  for (let i = 0; i < 11; i++) line(426.5, 60 + i * 8.5, 429, 60 + i * 8.5, 0.6);
  line(342, 128, 404, 128, 0.35);
  line(362, 163, 362, 192, 0.45);
  arc(432, 222, 20, 0.2, 5.9, -0.0003, 1, 0.3, 4); ring(432, 222, 12, 0.5, 0.001);

  for (let i = 0; i < 90; i++) P.push({ cx: Math.random() * W, cy: Math.random() * H, r: 0, a: 0, sp: 0, j: 2, ph: Math.random() * TAU, ox: 0, oy: 0, sz: 1, s: rgba(0.25), dust: true });
  return { P, s, C: { x: X(cx), y: Y(cy), R: R * s }, RX: { x: X(rx), y: Y(ry), r: 14 * s } };
}

export function startParticles(canvas, stage, state) {
  const g = canvas.getContext('2d');
  let P, C, RX, s, mx = -999, my = -999, t = 0;

  const resize = () => {
    canvas.width = innerWidth; canvas.height = innerHeight;
    const b = stage.getBoundingClientRect();
    ({ P, C, RX, s } = scene(b.left, b.top, b.width / 454, canvas.width, canvas.height));
  };
  addEventListener('resize', resize);
  addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; });
  addEventListener('pointerleave', () => { mx = my = -999; });

  const glow = (x, y, r0, r1, stops) => {
    const gr = g.createRadialGradient(x, y, r0, x, y, r1);
    stops.forEach(([o, c]) => gr.addColorStop(o, c));
    g.fillStyle = gr;
    g.fillRect(x - r1, y - r1, r1 * 2, r1 * 2);
  };

  function frame() {
    t += 0.016;
    state.amp += (state.target - state.amp) * 0.2;
    const amp = state.amp, RAD = 28 * s;
    g.globalCompositeOperation = 'source-over';
    g.fillStyle = 'rgba(2,8,12,.3)';
    g.fillRect(0, 0, canvas.width, canvas.height);
    g.globalCompositeOperation = 'lighter';
    glow(C.x, C.y, C.R * 0.3, C.R * 0.64, [[0, 'rgba(20,120,200,0)'], [0.5, `rgba(60,190,255,${0.16 + amp * 0.2})`], [0.75, 'rgba(30,150,255,.07)'], [1, 'rgba(0,0,0,0)']]);
    glow(RX.x, RX.y, 0, RX.r * 1.6, [[0, `rgba(255,255,255,${0.7 + amp * 0.3})`], [0.5, 'rgba(120,230,255,.35)'], [1, 'rgba(0,0,0,0)']]);
    let last = '';
    for (const p of P) {
      let x, y;
      if (p.dust) {
        p.cy = p.cy < 0 ? canvas.height : p.cy - 0.15 * state.calmK;
        x = p.cx + Math.sin(t + p.ph) * 6; y = p.cy;
      } else {
        p.a += p.sp * state.calmK * (1 + amp * 4);
        const rad = p.r * (1 + amp * 0.04) + Math.sin(t * (1.6 + amp * 6) + p.ph) * (p.j + amp * 0.5 * s);
        x = p.cx + Math.cos(p.a) * rad; y = p.cy + Math.sin(p.a) * rad;
      }
      const dx = x - mx, dy = y - my, d = Math.hypot(dx, dy), near = d < RAD && d > 0;
      p.ox += ((near ? (dx / d) * ((RAD - d) / RAD) * 14 * s * 0.5 : 0) - p.ox) * 0.12;
      p.oy += ((near ? (dy / d) * ((RAD - d) / RAD) * 14 * s * 0.5 : 0) - p.oy) * 0.12;
      if (p.s !== last) { g.fillStyle = p.s; last = p.s; }
      g.fillRect(x + p.ox, y + p.oy, p.sz, p.sz);
    }
    requestAnimationFrame(frame);
  }
  resize();
  frame();
}
