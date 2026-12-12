export const SITE = {
  url: 'https://renanduartedev.com.br', // use o MESMO valor em `site` no astro.config.mjs
  name: 'Renan Duarte',
  jobTitle: 'Desenvolvedor Web Front-End',
  lang: 'pt-BR',
  locale: 'pt_BR',
  themeColor: '#111111',   // troque pela cor de fundo real do site
  colorScheme: 'dark',     // 'light' | 'dark' | 'light dark'
  email: 'renanduartedev@gmail.com',
  whatsappUrl: 'https://wa.me/5513981052083',

  defaultTitle: 'Desenvolvedor Web e Criador de Sites',
  description:
    'Renan Duarte, desenvolvedor web front-end. Criador de sites, landing pages e e-mails marketing em HTML para profissionais liberais e pequenas empresas.',

  ogImage: '/og.png', // 1200x630, em /public
  ogImageAlt: 'Renan Duarte — Desenvolvedor web, criador de sites e landing pages',

  knowsAbout: [
    'Desenvolvimento front-end',
    'Criação de sites',
    'Landing pages',
    'Sites institucionais',
    'E-mail marketing em HTML',
    'Acessibilidade web',
    'Astro',
  ],
  social: [
    'https://www.linkedin.com/in/renanduartedev/',
    'https://github.com/DuarteRenan',
    'https://www.instagram.com/renanduarts/',
    'https://www.tiktok.com/@duartesr',
    'https://www.youtube.com/@RenanDuarteDev',
  ],
};

export const socials = [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/renanduartedev/' },
  { label: 'Instagram', url: 'https://www.instagram.com/renanduarts/' },
];

// Schema global (Person + WebSite). Em outro projeto, troque os tipos aqui.
export const globalSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE.url}/#person`,
      name: SITE.name,
      jobTitle: SITE.jobTitle,
      url: SITE.url,
      email: SITE.email,
      knowsAbout: SITE.knowsAbout,
      sameAs: socials.map(({ url }) => url),
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      description: SITE.description,
      inLanguage: SITE.lang,
      publisher: { '@id': `${SITE.url}/#person` },
    },
  ],
};