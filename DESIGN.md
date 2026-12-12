# DESIGN.md — Portfólio Renan Duarte

Fonte da verdade visual. Toda UI nova usa SOMENTE o que está aqui.

## Direção
Bold e tipográfico. Tema escuro único (sem light mode). Cantos retos, linhas de 1px,
sem sombras nem gradientes, muito espaço vazio, rótulos mono numerados (02 / Serviços).

## Tokens (src/styles/tokens.css)
A fonte da verdade é src/styles/tokens.css. Este arquivo só descreve as regras de uso.

## Valores literais (regra relaxada)
Permitido literal (em rem, dentro de componentes): padding, gap e margin internos até 3rem,
larguras em `ch` para o texto do hero, colunas de grid, aspect-ratio, max-width de elementos pequenos.
Sempre token: cores, famílias de fonte, tamanhos de texto (exceto 1rem), tracking e entrelinha
de títulos, espaços entre seções/blocos/itens/cabeçalhos, larguras de leitura (--measure*),
z-index, foco, easing e durações, alvo de toque (--target).


## Cor
- Fundo `--bg`, texto `--text`, texto secundário `--text-muted`. Nunca #000 nem #fff.
- `--accent` só no botão primário e em detalhes pequenos. Nunca em blocos grandes
  nem em texto corrido. Texto sobre o accent é sempre `--bg`.
- `--divider` separa seções e blocos (decorativo, baixo contraste de propósito).
- `--border` só em controles (botões, toggle) e bordas que precisam de 3:1.
- `--line-soft` separa itens dentro de uma seção.
- Contraste mínimo: 4,5:1 para texto, 3:1 para bordas de controles.

## Tipografia
- Archivo (variável, pesos 400–800) para tudo; mono só para rótulos e metadados.
- h1: clamp(2.25rem, 7vw + 1rem, 7.5rem), peso 800, tracking -.04em, line-height .98
- h2: clamp(2.25rem, 6vw + .75rem, 6rem), mesmo estilo do h1
- h3: clamp(1.5rem, 1vw + 1.25rem, 2rem), peso 700; título de case: clamp(2rem, 4vw + 1rem, 3.5rem)
- Wordmark do footer: `--fs-wordmark` (clamp(2.5rem, 12vw, 10rem)).
- Corpo: 1rem / 1.55; intro: 1.125rem, máx. 38rem
- Rótulo mono: .8125rem, MAIÚSCULAS, tracking .08em
- Títulos usam `text-wrap: balance`, `overflow-wrap: anywhere`, sem hifenização automática.

## Espaçamento
Só tokens: `--space-section` (padding vertical da seção), `--space-block` (entre blocos),
`--space-item` (entre itens), `--space-head` (H2 → intro), `--space-label` (rótulo → H2).
Nenhum valor solto fora dessa escala, exceto 1rem/.5rem em microajustes internos.

## Layout
- Container `.wrap`: máx. 80rem, padding lateral `--pad`.
- Mobile-first. Breakpoints: 40em, 48em, 64em.
- Cada seção: `border-top: 1px solid var(--divider)` e padding `--space-section`.
Exceção documentada: o hero não tem border-top, usa --space-block e ocupa a altura da tela menos o header. Seções usam main > section.

## Forma
Raio 0. Bordas de 1px. Sem sombras. Placeholders de imagem em `--box` com borda.

## Componentes
- Botão: primário (fundo accent, texto --bg), secundário (borda), pequeno (.btn--sm).
- Rótulo: mono, maiúsculo, numerado.
- Card de case: meta → título grande → descrição → destaques → link; detalhes em <details>.
- Footer: linha superior em 3 colunas (Navegar, Redes, Contato) com rótulos mono maiúsculos; nome "Renan Duarte" gigante (peso 800, tracking de display, cor --text), em duas linhas no mobile e uma linha a partir de 48em; linha final em mono: © ano, cidade e "Voltar ao topo"; sem accent; links com alvo de toque mínimo --target.
- Acordeão: <details>/<summary> nativos, com + e − gerados por CSS. Títulos de grupo do FAQ usam a variante rótulo (mono, maiúsculo); as perguntas do FAQ podem hifenizar.
- Toggle claro/escuro dos e-mails: radios nativos estilizados.
- Passos do processo: <ol> com numeração por CSS counter.
- Placar (scores): <dl>, valor grande acima do rótulo.
- Acordeão tem dois tamanhos: .more (pequeno) e .faq (grande). Botões: min-height --target; só os do hero esticam em 100% no mobile.

## Movimento (implementar por último)
Permitido apenas: (1) entrada do hero, (2) reveal no scroll via `data-reveal`,
(3) hover de link, card e botão. Só `transform` e `opacity`, usando --ease e as durações.
`prefers-reduced-motion` desliga tudo.

## Acessibilidade
Skip link, `lang="pt-BR"`, headings em ordem, `aria-labelledby` nas seções,
`focus-visible` em tudo que recebe foco, `role="list"` em listas sem marcador,
`alt` descritivo, alvos de toque de pelo menos 44px.

## Proibido
Hex fora de tokens.css (exceção: `site.themeColor`, que alimenta o `<meta theme-color>` e deve ser igual a `--bg`); cores novas; mais de um accent; sombras; raio; light mode; fontes além de Archivo e a mono; !important.