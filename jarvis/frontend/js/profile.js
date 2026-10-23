// Perfil do dono. O nome real NUNCA é falado nem escrito no código-fonte.
const KEY = 'jarvis_profile_v1';
const DEFAULT = { alias: 'Sr. Stark', real: '' };

export function cleanName(raw) {
  const s = String(raw).normalize('NFKC').replace(/[^\p{L}\p{N} .'-]/gu, '').trim().slice(0, 40);
  return s.replace(/(^|\s)\p{L}/gu, (m) => m.toUpperCase());
}

export function loadProfile() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (data && typeof data === 'object') {
      return { alias: cleanName(data.alias) || DEFAULT.alias, real: cleanName(data.real) };
    }
  } catch { /* armazenamento indisponível ou corrompido: usa o padrão */ }
  return { ...DEFAULT };
}

export function saveProfile(profile) {
  try { localStorage.setItem(KEY, JSON.stringify(profile)); } catch { /* ignora */ }
}
