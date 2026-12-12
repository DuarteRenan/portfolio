# Portfólio — Renan Duarte

Site institucional e portfólio de Renan Duarte, desenvolvedor web front-end.
Página única, em português (pt-BR), com foco em landing pages e criação de sites
para profissionais liberais e pequenas empresas.

## Stack

| Camada       | Escolha                                              |
| :----------- | :--------------------------------------------------- |
| Framework    | [Astro](https://astro.build) 7 (site estático)        |
| Estilo       | [Tailwind CSS](https://tailwindcss.com) 4 via plugin Vite |
| Tipografia   | Archivo (400/600/700/800) pela Fonts API do Astro     |
| Linguagem    | TypeScript (`strict`, via `astro/tsconfigs/strict`)   |
| Gerenciador  | pnpm                                                  |
| Extras       | `@astrojs/sitemap`, `@astrojs/check`                  |

## Requisitos

- Node.js `>= 22.23.4`
- pnpm

## Comandos

Todos rodam na raiz do projeto:

| Comando          | Ação                                              |
| :--------------- | :------------------------------------------------ |
| `pnpm install`   | Instala as dependências                           |
| `pnpm dev`       | Servidor local em `localhost:4321`                |
| `pnpm build`     | Gera o site estático em `./dist/`                 |
| `pnpm preview`   | Pré-visualiza o build local                       |
| `pnpm astro check` | Verificação de tipos e diagnóstico do Astro     |

## Estrutura

```text
/
├── public/                  # Ícones e arquivos servidos como estão
├── src/
│   ├── components/
│   │   ├── layout/          # MainNav, Footer
│   │   ├── Hero, Servicos, Trabalhos, Processo,
│   │   │   Sobre, Faq, Contato
│   │   └── SEO.astro        # Metadados, Open Graph, JSON-LD
│   ├── data/                # Conteúdo e listas repetidas
│   │   ├── site.ts          # Nome, URL, e-mail, redes, schemas
│   │   ├── servicos.ts      # Lista de serviços
│   │   ├── social.ts        # Lista de redes
│   │   └── copy.ts
│   ├── layouts/Layout.astro # <html>, fontes, navegação, footer
│   ├── pages/index.astro    # Única rota; compõe as seções
│   ├── scripts/main.js      # JS global (hoje vazio)
│   └── styles/
│       ├── global.css       # Base, utilitários e componentes
│       └── tokens.css       # Design tokens expostos ao Tailwind (@theme)
├── astro.config.mjs         # site, sitemap, Tailwind, fontes
├── DESIGN.md                # Fonte da verdade visual
└── AGENTS.md                # Regras de trabalho no repositório
```

## Seções da página

A home é montada em `src/pages/index.astro`, nesta ordem:

1. **Hero** — chamada principal
2. **Serviços** — o que é desenvolvido
3. **Trabalhos** — cases com notas de performance (Lighthouse/PageSpeed)
4. **Processo** — como o trabalho acontece
5. **Sobre** — apresentação pessoal
6. **FAQ** — dúvidas frequentes em acordeão nativo (`<details>`)
7. **Contato** — chamada final

`MainNav` e `Footer` vêm do `Layout`, fora do `<main>`.

## Design system

`DESIGN.md` é a fonte da verdade visual e `src/styles/tokens.css` é a fonte da
verdade dos valores. Regras centrais:

- Tema escuro único, cantos retos, bordas de 1px, sem sombras nem gradientes.
- Cor, tipografia, espaçamento, z-index e movimento só via tokens.
- Literais permitidos apenas em paddings/gaps/margens internos curtos, colunas
  de grid, `aspect-ratio` e `max-width` de elementos pequenos.
- Rótulos monoespaçados numerados (ex.: `02 / Serviços`).
- Mobile-first, breakpoints em 40em, 48em e 64em.

Nada de hex, `px` ou `rem` soltos fora de `tokens.css`.

## Conteúdo e dados

- Textos de lista (projetos, serviços, processo, FAQ, redes) ficam em `src/data/`.
- Texto único pode ficar dentro do componente.
- Dados globais do site (nome, URL, e-mail, redes, schemas) ficam em
  `src/data/site.ts`. A URL deve ser a mesma de `site` em `astro.config.mjs`.
- Nunca inventar números, depoimentos, links ou telefones.

## SEO e metadados

`src/components/SEO.astro` gera título, description, canonical, robots, Open
Graph, Twitter Card e JSON-LD (`Person` + `WebSite`, com espaço para schemas
extras por página). O `Layout` repassa as props e o sitemap é gerado por
`@astrojs/sitemap`.

## Acessibilidade

- HTML semântico, headings em ordem, `aria-labelledby` nas seções.
- Skip link, foco visível em tudo que recebe foco e alvos de toque de 44px.
- Animações, quando existirem, só com `transform`/`opacity` e desligadas em
  `prefers-reduced-motion`.

## Pendências conhecidas

Itens ainda não finalizados no momento deste commit:

- `src/pages/index.astro` usa título/description provisórios e um `<main>`
  aninhado dentro do `<main>` do `Layout`.
- `src/data/servicos.ts` e `src/data/social.ts` têm dados de exemplo (`'...'`);
  `src/data/copy.ts` e `src/scripts/main.js` estão vazios.
- Imagens de Open Graph e ícones `apple-touch-icon` / `site.webmanifest`
  referenciados em `SEO.astro` ainda não estão em `public/`.
- Movimento (entrada do hero, reveal no scroll, hovers) ainda não implementado.
