// Rótulos do HUD nas mesmas coordenadas da arte original (454 x 268).
const T = (text, x, y, cls = '', id = '') => ({ text, x, y, cls, id });
const B = (id, x, y, w) => ({ bar: true, id, x, y, w });
const feeds = ['Gmail', 'Wikipedia', 'RSS', 'Slack', 'LinkedIn', 'Câmbio', 'Data Zone', 'GitHub', 'Twitter', 'Facebook', 'YouTube'];
const apps = ['Photoshop', 'Word', 'Excel', 'PowerPoint'];

const ITEMS = [
  T('', 46, 41, 'c sm', 'mo'), T('', 46, 55, 'c xl', 'dy'),
  T('--:--:--', 79, 22, 'md', 'clk'), T('', 83, 31, 'dim sm', 'dt'),
  T('Capacidade total 123 G', 23, 92, 'xs'), T('Capacidade livre 12 G', 23, 103, 'xs'),
  T('100%', 40, 133, 'c xs'),
  T('SECURITY AI', 66, 118, 'sm'), T('Ameaças: 0', 66, 126, 'xs', 's1'),
  B('b1', 66, 131, 48), B('b2', 66, 136, 48), T('Risco: BAIXO', 66, 143, 'xs dim', 's4'),
  T('Transmissão', 8, 191, 'xs'), T('rede segura', 8, 199, 'xs dim'),
  T('J.A.R.V.I.S', 230, 116, 'c sm'), T('AI', 230, 142, 'c md'),
  T('SISTEMAS ONLINE', 230, 168, 'c xs dim', 'st'),
  T('Documentos', 372, 21, 'r xs'), T('Vídeos', 362, 30, 'r xs'), T('Downloads', 440, 30, 'r xs'),
  T('Música', 333, 47, 'r xs'), T('Programas', 333, 55, 'r xs'),
  ...feeds.map((s, i) => T(s, 449, 60 + i * 8.5, 'r xs')),
  T('HOUSEKEEPING ENCRYPTION', 342, 125, 'sm'), T('AES-256 ATIVO', 342, 132, 'xs'),
  T('Limpeza de cache 0%', 342, 139, 'xs', 'e1'), B('b4', 342, 144, 60), T('', 342, 151, 'xs dim hex', 'hex'),
  ...apps.map((s, i) => T(s, 366, 165 + i * 7.5, 'xs')), T('sistema Stark', 449, 176, 'r xs dim'),
  T('núcleo estável', 449, 200, 'r xs'), T('30°', 432, 222, 'c lg'), T('Temperatura da CPU', 432, 246, 'c xs dim'),
];

export function buildLayout(stage) {
  for (const it of ITEMS) {
    const el = document.createElement('div');
    el.className = it.bar ? 'bar' : `t ${it.cls}`;
    el.style.left = `${(it.x / 454) * 100}%`;
    el.style.top = `${(it.y / 268) * 100}%`;
    if (it.bar) {
      el.style.width = `${(it.w / 454) * 100}%`;
      const fill = document.createElement('i');
      fill.id = it.id;
      el.append(fill);
    } else {
      if (it.id) el.id = it.id;
      el.textContent = it.text;
    }
    stage.append(el);
  }
}
