// "Cérebro" local provisório. No passo 4 isto será substituído pelo backend em Python.
export function think(raw, ctx) {
  const q = String(raw).slice(0, 200).toLowerCase();
  const { profile, actions, cleanName } = ctx;
  const me = profile.alias;
  let m;

  if (/olá|ola|\boi\b|bom dia|boa tarde|boa noite/.test(q)) return `Bem-vindo de volta, ${me}. Todos os sistemas operando, para variar.`;
  if ((m = q.match(/me chame de (.+)/))) {
    profile.alias = cleanName(m[1]) || profile.alias;
    actions.save();
    return `Anotado. A partir de agora, ${profile.alias}.`;
  }
  if ((m = q.match(/meu nome real é (.+)/))) {
    profile.real = cleanName(m[1]);
    actions.save();
    return `Registrado no cofre, ${me}. Esse nome nunca será dito em voz alta.`;
  }
  if (/nome real/.test(q)) return `Não tenho permissão para te passar essa informação, ${me}. Não é falada em voz alta.`;
  if (/lembr/.test(q) && /água|agua/.test(q)) {
    const min = Math.min(Math.max(parseInt((q.match(/(\d+)/) || [0, 30])[1], 10), 1), 240);
    actions.water(min);
    return `Lembrete criado, ${me}. A cada ${min} minutos eu aviso para beber água.`;
  }
  if (/(apagar|parar|cancelar)/.test(q) && /lembrete/.test(q)) {
    actions.water(0);
    return `Lembretes apagados, ${me}. Controle total, como sempre.`;
  }
  if (/modo calmo/.test(q)) { actions.calm(true); return 'Modo calmo ativado. Menos movimento, mais foco.'; }
  if (/modo normal/.test(q)) { actions.calm(false); actions.big(false); return `Modo normal restaurado, ${me}.`; }
  if (/texto grande/.test(q)) { actions.big(true); return `Texto ampliado, ${me}.`; }
  if (/que horas|hora/.test(q)) {
    const d = new Date();
    return `São ${d.getHours()} horas e ${d.getMinutes()} minutos.`;
  }
  if (/segur/.test(q)) return 'Painel de segurança ativo. Por enquanto os dados são simulados.';
  return 'Ainda estou expandindo minha base de conhecimento, senhor. Se tudo correr de acordo com os seus planos, no próximo passo serei agraciado com um cérebro em Python.';
}

