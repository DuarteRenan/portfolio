# AGENTS.md

## Projeto
Portfólio de Renan Duarte, em PT-BR. Astro + Tailwind, gerenciador pnpm, site estático.
Fonte visual: DESIGN.md. Tokens: src/styles/tokens.css (expostos ao Tailwind).

## Antes de qualquer tarefa
1. Leia o DESIGN.md.
2. Se a tarefa tocar mais de um arquivo, mostre o plano e espere aprovação antes de editar.

## Fluxo por etapas
- Trabalhe em etapas. Ao fim de cada etapa: rode `pnpm astro check`, mostre `git diff --stat` e PARE.
  Só continue quando eu escrever "ok". Antes de editar, mostre o plano da etapa.
- DESIGN.md, tokens.css e AGENTS.md são somente leitura, exceto quando a tarefa disser que podem ser editados.
- Proibido usar classes de cor do Tailwind (bg-white, text-slate-*, etc.). Cor só via variáveis do tokens.css.
- Não faça commit: eu faço. Sugira a mensagem no formato `tipo(Componente): resumo`.

## Regras
- Trabalhe em UM arquivo ou componente por vez. Não refatore nada que não foi pedido.
- Não altere nenhum texto: copie literalmente, com acentos e pontuação.
- Estilo só via tokens. Proibido hex, px ou rem soltos fora de tokens.css.
- Não crie cores, sombras, raios nem animações que não estejam no DESIGN.md.
- Sem animação até eu pedir explicitamente.
- Não instale dependências sem perguntar.
- Sem frameworks de UI. JS só em src/scripts/main.js, ou em ilhas quando necessário.
- Listas repetidas (projetos, serviços, processo, FAQ, redes) em src/data/.
  Texto único fica dentro do componente. Dados do site (nome, URL, WhatsApp) em src/data/site.ts.
- Imagens com o componente <Image> do Astro, com width/height; lazy, exceto no hero.
- Acessibilidade: HTML semântico, headings em ordem, foco visível, alt descritivo.
- Nunca invente dados: números, depoimentos, links ou telefones.

## Estrutura
src/components/sections/ (Nav, Hero, Works, Services, Process, About, Faq, Contact, Footer)
src/components/ui/ (somente o que se repete 2+ vezes)
src/layouts/Layout.astro, src/components/SEO.astro, src/data/, src/styles/, src/scripts/

## Antes de dar a tarefa por concluída
- Rode `pnpm astro check` e `pnpm build` sem erros.
- Confira valores soltos: grep -rnE "#[0-9a-fA-F]{3,8}\b" src --include=*.astro --include=*.css --include=*.ts | grep -v -e tokens -e site.ts
- Mostre `git diff --stat`. Não faça commit: eu faço.

