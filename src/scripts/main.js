import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { CustomEase } from 'gsap/CustomEase';

gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);

// Menu principal: abre e fecha no mobile.
const header = document.querySelector('.topbar');
const toggle = header?.querySelector('[data-nav-toggle]');
const menu = header?.querySelector('[data-nav]');

if (header && toggle && menu) {
  const label = toggle.querySelector('.sr-only');
  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

  const setOpen = (open) => {
    header.dataset.open = String(open);
    toggle.setAttribute('aria-expanded', String(open));
    if (label) label.textContent = open ? 'Fechar menu' : 'Abrir menu';
  };

  toggle.addEventListener('click', () => setOpen(!isOpen()));

  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });

  window.matchMedia('(min-width: 64em)').addEventListener('change', () => setOpen(false));
}

// Acordeões: abertura e fechamento com altura animada (como o accordion da shadcn/Radix).
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const rootStyle = getComputedStyle(document.documentElement);
const durBase = parseFloat(rootStyle.getPropertyValue('--dur-base')) || 400; // ms
const durFast = parseFloat(rootStyle.getPropertyValue('--dur-fast')) || 150; // ms
const ease = rootStyle.getPropertyValue('--ease').trim() || 'ease-out';
const running = new WeakMap();
const intent = new WeakMap();

// Altura do <details> fechado: summary + padding/bordas verticais do próprio details.
const closedHeight = (details, summary) => {
  const cs = getComputedStyle(details);
  return (
    summary.offsetHeight +
    parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) +
    parseFloat(cs.borderTopWidth) + parseFloat(cs.borderBottomWidth)
  );
};

const animateDetails = (details, summary, open) => {
  const from = details.getBoundingClientRect().height;
  const prev = running.get(details);
  if (prev) {
    prev.cancel();
    running.delete(details);
  }

  if (open) details.open = true;
  const to = open ? details.getBoundingClientRect().height : closedHeight(details, summary);
  if (Math.abs(to - from) < 1) {
    if (!open) details.open = false;
    intent.delete(details);
    delete details.dataset.accAnim;
    return;
  }

  details.dataset.accAnim = '';
  const anim = details.animate(
    [{ height: `${from}px` }, { height: `${to}px` }],
    { duration: durBase, easing: ease, fill: 'both' }
  );
  running.set(details, anim);

  anim.finished
    .then(() => {
      if (running.get(details) !== anim) return;
      running.delete(details);
      intent.delete(details);
      if (!open) details.open = false;
      anim.cancel();
      delete details.dataset.accAnim;
    })
    .catch(() => {});
};

for (const details of document.querySelectorAll('details')) {
  const summary = details.querySelector(':scope > summary');
  if (!summary) continue;

  summary.addEventListener('click', (event) => {
    if (reduceMotion.matches) return; // comportamento nativo, sem animação
    event.preventDefault();

    const current = intent.has(details) ? intent.get(details) : details.open;
    const open = !current;
    intent.set(details, open);
    animateDetails(details, summary, open);
  });
}

// Hero + Serviços: sticky stacking — o Hero fica pinado sob o header enquanto
// Serviços sobe por cima; durante a entrada o Hero encolhe e perde opacidade.
const mm = gsap.matchMedia();
mm.add('(prefers-reduced-motion: no-preference)', () => {
  const hero = document.querySelector('.hero');
  const servicos = document.querySelector('#servicos');
  if (!hero || !servicos) return;

  const headerH = () => document.querySelector('.topbar')?.offsetHeight ?? 0;

  ScrollTrigger.create({
    trigger: hero,
    start: () => `top top+=${headerH()}`,
    endTrigger: servicos,
    end: () => `top top+=${headerH()}`,
    pin: true,
    pinSpacing: false,
  });

  gsap
    .timeline({
      scrollTrigger: {
        trigger: servicos,
        start: 'top bottom',
        end: () => `top top+=${headerH()}`,
        scrub: 0.5,
      },
    })
    .to(hero, {
      scale: 0.94,
      opacity: 0.35,
      transformOrigin: 'center top',
      ease: 'none',
    });
});

// Títulos das seções: text masking — cada linha sobe de dentro da própria máscara.
// Easing do GSAP derivado do token --ease (cubic-bezier).
const bezier = ease.match(/cubic-bezier\(\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*\)/);
const titleEase = bezier
  ? CustomEase.create('tokenEase', `M0,0 C${bezier[1]},${bezier[2]} ${bezier[3]},${bezier[4]} 1,1`)
  : 'power4.out';

const titleMedia = gsap.matchMedia();
titleMedia.add('(prefers-reduced-motion: no-preference)', () => {
  const titles = document.querySelectorAll('main h1, main h2');
  if (!titles.length) return;

  const splits = [];
  const played = new WeakSet();
  let cancelled = false;

  document.fonts.ready.then(() => {
    if (cancelled) return;

    for (const el of titles) {
      splits.push(
        SplitText.create(el, {
          type: 'lines',
          mask: 'lines',
          linesClass: 'split-line',
          autoSplit: true,
          onSplit: (self) => {
            for (const mask of self.masks) mask.style.overflowClipMargin = '.2em';
            if (played.has(el)) return;
            return gsap.from(self.lines, {
              yPercent: 140,
              duration: durBase / 300,
              stagger: (durFast / 1000) * 0.4,
              ease: titleEase,
              scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                once: true,
                onEnter: () => played.add(el),
              },
            });
          },
        })
      );
    }
  });

  return () => {
    cancelled = true;
    for (const split of splits) split.revert();
  };
});

// Sobre: parallax suave na imagem — sobe/desce dentro da moldura conforme o scroll.
gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  const img = document.querySelector('.sobre-grid .media img');
  if (!img) return;

  gsap.fromTo(
    img,
    { yPercent: -10, scale: 1.25 },
    {
      yPercent: 10,
      scale: 1.25,
      ease: 'none',
      scrollTrigger: {
        trigger: img,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.5,
      },
    }
  );
});
