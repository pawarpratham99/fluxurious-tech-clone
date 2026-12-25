# Fluxurious Tech: Website Recreation

A custom restyle of the Home, About and Services pages of [fluxurioustech.com](https://www.fluxurioustech.com), rebuilt with React and Tailwind CSS with added motion and 3D.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_Site-06B6D4?style=for-the-badge)](https://fluxurious-tech-clone.vercel.app)
[![Repository](https://img.shields.io/badge/Repository-GitHub-181717?style=for-the-badge&logo=github)](https://github.com/prathampawar99/fluxurious-tech-clone)

> Built for internship evaluation. The brand and original content belong to Fluxurious Tech.

## Design and Engineering Approach

**Preserved from the original**

- Headings, marketing copy, section order and content hierarchy, based on screenshots of the live site

**Intentionally changed**

- **Visual system:** deep slate with cyan and blue accents, Space Grotesk headings and Inter body text
- **Artwork:** original illustrations replaced with custom SVGs, icons and project imagery
- **Motion and 3D:** scroll reveals, hover effects, Three.js scenes and smooth scrolling
- **Reusability:** shared components such as `Reveal`, `SpotlightCard` and `Section`, with repeated content kept in data files
- **Responsiveness:** layouts adapt from mobile to desktop, and the custom cursor is limited to mouse-based devices

**Filled in where the source was not visible:** roadmap Weeks 3 and 4 and additional project slides are placeholders. FAQ answers 2 to 8 and service workflow steps are drafts.

## Pages and Key Features

All routes share the Navbar, Footer and floating Ask FluxBot button.

### Home (`/`)
- Hero with a floating dashboard mockup and 3D particle scene
- Offerings, tech stack, roadmap and testimonials
- Featured Projects carousel
- Contact form with client-side validation

### About Us (`/about`)
- Studio introduction with an animated team illustration
- Stats cards, quote banner and custom “WORK” graphic

### Services (`/services`)
- Animated jetpack hero and 3D wave background
- Eight service cards with category filters and expandable workflows
- Five-step delivery process
- Filterable FAQ accordion and contact call to action

## Tech Stack

| Area | Tools |
| --- | --- |
| Frontend | React, Vite, Tailwind CSS |
| Animation and 3D | Framer Motion, Three.js, React Three Fiber, Drei, Lenis |
| Routing and icons | React Router DOM, Lucide React |
| Deployment | Vercel, Netlify |

## Project Structure

```text
fluxurious-tech/
├── public/
│   ├── images/
│   │   ├── offerings/
│   │   └── projects/
│   └── _redirects
├── src/
│   ├── components/
│   ├── data/
│   │   ├── content.js
│   │   └── servicesData.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Services.jsx
│   │   └── Stub.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── tailwind.config.js
├── vercel.json
└── package.json
```

## Getting Started

Requires Node.js 20.19+ or 22.12+.

```bash
git clone https://github.com/prathampawar99/fluxurious-tech.git
cd fluxurious-tech
npm install
npm run dev
```

Create a production build:

```bash
npm run build
```

## Deployment

Use `npm run build` as the build command and `dist` as the output directory. Client-side routes survive a page refresh through:

- **Vercel:** the rewrite in `vercel.json`
- **Netlify:** the fallback in `public/_redirects`

## Current Limitations

- The contact form validates input but does not send messages.
- FluxBot is a UI placeholder.
- `/projects` and `/pricing` are placeholder pages.

## Author

**Pratham Naresh Pawar**

[GitHub](https://github.com/prathampawar99) · [LinkedIn](https://linkedin.com/in/prathampawar99)