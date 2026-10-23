# J.A.R.V.I.S

## Como rodar
```
python -m venv venv
venv\Scripts\activate        (Mac/Linux: source venv/bin/activate)
pip install -r requirements.txt
python backend/main.py
```
Abra http://127.0.0.1:8000

## Estrutura
- `backend/main.py`: servidor FastAPI com cabeçalhos de segurança (CSP estrita, sem scripts inline)
- `frontend/js/`: um módulo por responsabilidade (partículas, HUD, voz, perfil, cérebro)

## Segurança já aplicada
- Servidor só em 127.0.0.1 e só aceita Host localhost
- CSP: scripts e estilos apenas do próprio servidor, sem fontes ou CDNs externos
- Sem innerHTML (anti-XSS); entradas do perfil são sanitizadas
- Nome real nunca fica no código-fonte; não vai para IAs externas
- Docs automáticas da API desativadas; dependências com versão fixa (rode `pip install pip-audit && pip-audit`)

## Aviso de privacidade
O botão de voz usa o reconhecimento do navegador, que no Chrome envia o áudio para servidores do Google.
Será trocado por reconhecimento local (Whisper) numa etapa futura.
