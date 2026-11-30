# Brazuka's Barbershop: Website

Site premium para a Brazuka's Barbershop (4 Emmett Place, Cork). Projeto **TrendCode**.

- **Frontend:** React + JavaScript (Vite), CSS puro em `frontend/src/styles/`
- **Backend:** Node.js + Express (mínimo por enquanto, escopo a definir)
- **Deploy:** Vercel
- **Agendamento:** Booksy (todos os CTAs)

Antes de mexer no projeto, leia `CLAUDE.md` (plano original) e `EDITS.md` (mudanças; vale sobre o CLAUDE.md).

---

## Rodar localmente

### Frontend
```bash
cd frontend
npm install
npm run dev        # http://localhost:5173
npm run build      # gera frontend/dist
npm run preview    # serve o build
```

### Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev        # http://localhost:4000/api/health
```

---

## Fotos reais

As fotos ficam em `imgs/` (raiz do projeto) e entram no site **automaticamente**, sem mexer no código:

| Pasta | Onde aparece |
|---|---|
| `imgs/hero/` | card do hero (1ª foto) |
| `imgs/interior/` | The Experience (1ª e 2ª fotos) |
| `imgs/exterior/` | Visit Us (1ª foto) |
| `imgs/team/` | retratos: `caio.jpg`, `guilherme.jpg`, `cristiano.jpg`, `vinicius.jpg`, `kaique.jpg` |
| `imgs/gallery/` | galeria (todas as fotos, em ordem alfabética) |

- Formatos: jpg, jpeg, png, webp
- Dica: nomeie com número para controlar a ordem (`01-fade.jpg`, `02-beard.jpg`...)
- Otimize antes (largura máx. ~1600px, WebP ou JPG qualidade 80)
- Sem foto na pasta, o site mostra um placeholder com o escudo

## Conteúdo

| O quê | Onde |
|---|---|
| Textos EN / PT | `frontend/src/i18n/en.json` e `pt.json` |
| Preços e durações | `frontend/src/data/services.js` |
| Equipe | `frontend/src/data/team.js` (+ textos no i18n) |
| Horários | `frontend/src/data/hours.js` |
| Reviews (só reais!) | `frontend/src/data/reviews.js` |
| Links, endereço, notas | `frontend/src/data/business.js` |
| Cores, fontes, espaçamentos | `frontend/src/styles/base/variables.css` |
| Tema PT (verde/amarelo) | `frontend/src/styles/base/themes.css` |

## Estrutura

```
brazukas-barber/
├── frontend/
│   ├── public/              # favicon, ícones
│   └── src/
│       ├── assets/logo/     # logos recortadas (EN e PT)
│       ├── components/      # Button, Logo, LangToggle, Photo, Marquee, Lightbox...
│       ├── sections/        # Header, Hero, Services, Experience, Team...
│       ├── hooks/           # useLang, useOpenNow, useReveal, useActiveSection
│       ├── i18n/            # en.json, pt.json
│       ├── data/            # conteúdo estático
│       └── styles/          # base/, layout/, components/, sections/, main.css
├── backend/src/             # routes, controllers, services, middlewares, config
├── imgs/                    # logos originais + fotos reais
├── reference/               # referência visual (Stitch), não versionada
├── CLAUDE.md
├── EDITS.md
└── README.md
```

## Deploy na Vercel

1. Importar o repositório na Vercel
2. **Root Directory:** `frontend`
3. Framework: Vite (detectado automaticamente). Build: `npm run build`. Output: `dist`
4. Manter ligado "Include source files outside of the Root Directory", porque as fotos vêm de `imgs/`
