# Portfolio - Renan Duarte

A modern portfolio website showcasing creative solutions and projects built with **Astro** and **Tailwind CSS**.

## 🚀 Features

- **Fast & Modern**: Built with Astro for optimal performance
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Project Showcase**: Display of landing pages and websites
- **Email Marketing Section**: Showcase of responsive email campaigns with visual previews
- **Smooth Animations**: AOS (Animate On Scroll) for engaging user experience
- **Dark Mode Ready**: Modern dark theme with grain texture backgrounds

## 🏗️ Project Structure

```text
/
├── public/
│   ├── grain-texture.avif      # Texture asset
│   └── robots.txt
├── src/
│   ├── assets/images/projects/ # Project images
│   ├── components/
│   │   ├── sections/           # Page sections
│   │   │   ├── Hero.astro
│   │   │   ├── ProjectsSection.astro
│   │   │   ├── EmailMarketingSection.astro
│   │   │   ├── Skills.astro
│   │   │   ├── Career.astro
│   │   │   ├── Contact.astro
│   │   │   └── Footer.astro
│   │   ├── Nav.astro
│   │   └── SEO.astro
│   ├── data/
│   │   ├── projects.json
│   │   └── socialLinks.json
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── 404.astro
│   │   └── projects/
│   ├── styles/
│   │   └── global.css
│   └── ...
├── package.json
├── astro.config.mjs
└── tsconfig.json
```

## 🎯 Sections

- **Hero**: Eye-catching introduction
- **Projects**: Showcase of landing pages and websites
- **Email Marketing**: 4 responsive email campaign previews (Clube Pag, Modern Layout Template, Modelo Antigo, Sedex Hoje)
- **Skills**: Technical expertise display
- **Career**: Professional experience and timeline
- **Contact**: Get in touch section
- **Footer**: Links and information

## 🧞 Commands

Run from the project root:

| Command              | Action                                    |
| :------------------- | :---------------------------------------- |
| `pnpm install`       | Install dependencies                      |
| `pnpm run dev`       | Start dev server at `localhost:4321`      |
| `pnpm run build`     | Build production site to `./dist/`        |
| `pnpm run preview`   | Preview build locally before deploying    |
| `pnpm run astro ...` | Run Astro CLI commands                    |

## 📦 Technologies

- **Astro** - Static site builder
- **Tailwind CSS** - Utility-first CSS framework
- **JavaScript** - Interactive features
- **AOS** - Animate On Scroll library
- **Remix Icons** - Icon library

## 🎨 Design

- Modern dark theme with blue-to-teal gradient accents
- Responsive grid layouts
- Smooth hover animations
- Professional card-based design patterns
- Cross-client compatible email marketing examples

## 📄 Recent Updates

- Added Email Marketing section with 4 project cards showcasing responsive email campaigns
- Integrated live preview images for email campaigns
- Added links to GitHub repositories for each email project

## 👀 Want to learn more?

- [Astro Documentation](https://docs.astro.build)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Portfolio Live](https://renanduarte.dev)
