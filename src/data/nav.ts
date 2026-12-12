export interface NavLink {
  label: string;
  href: string;
}

// Menu principal e rodapé usam a mesma lista, na mesma ordem.
export const nav: NavLink[] = [
  { label: 'Serviços', href: '#servicos' },
  { label: 'Trabalhos', href: '#trabalhos' },
  { label: 'Processo', href: '#processo' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Perguntas', href: '#faq' },
  { label: 'Contato', href: '#contato' },
];
