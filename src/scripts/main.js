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
