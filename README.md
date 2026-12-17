# Portfolio: a personal website with a manga touch

**Live site:** [portafolionicko.netlify.app](https://portafolionicko.netlify.app) · [English version](https://portafolionicko.netlify.app/en/)

![Home page of the portfolio: a manga illustration in a circle, a code note, the greeting and two buttons](public/img/compartir.jpg)

## Hi, I'm Nickolas 👋

I'm a systems engineer. I build websites, web systems and applications.

This project is my personal portfolio: one page that shows who I am, what I work with and how to reach me.

---

## About the project

I wanted a portfolio that is quick to read and still has personality. Everything sits on one dark page, with a single lavender accent and black and white illustrations inspired by manga panels.

The site is in Spanish and English. Both versions are built as complete HTML, so the content can be read before JavaScript loads.

### Sections

| Section | What it shows |
| --- | --- |
| Home | Greeting, a short introduction and links to the projects and GitHub |
| Skills | A Mac style window where my skills are written as code, each with its icon |
| Projects | Three public projects with a picture, one line and links to the site or code |
| Contact | A manga panel with a speech bubble and four ways to reach me |

## Features

- **Two languages:** Spanish at `/` and English at `/en/`, with a button to switch.
- **Smooth navigation:** menu links glide to each section and slow down on arrival.
- **Living background:** small lights drift and twinkle behind the page.
- **Code that writes itself:** the lines of the skills window appear as you scroll.
- **Animation control:** a button in the header pauses or resumes all movement, and the choice is remembered.
- **Glass menu:** a clear bar with a marker that follows the current section.
- **Phone version:** compact project rows, a folding menu and large touch areas.

## Technical highlights

- **Pre-rendered pages:** React renders each language to HTML at build time, then takes over in the browser.
- **Accessibility:** keyboard navigation, a skip link, text for screen readers and motion on by default on computers and off on phones, with a header button to switch it.
- **Light background:** the lights are drawn on one canvas from four small pre-drawn images, and stop when motion is paused.
- **No jumps while moving:** pictures further down are prepared while the browser is idle.
- **Content apart from design:** all texts live in one file per language.

## Tech stack

- **React 19** for the interface
- **Vite 8** for development and builds
- **Lenis** for smooth scrolling
- **Lucide** for interface icons
- **CSS** without frameworks, including scroll-driven animations
- **Canvas** for the background lights

## Project structure

```
├── index.html            Spanish page
├── en/index.html         English page
├── public/               Fonts, icons and images
├── scripts/
│   └── prerender.mjs     Writes the HTML of each language
└── src/
    ├── components/       One file per section, plus shared pieces
    ├── content/          Texts in Spanish and English, links and projects
    ├── hooks/            Motion, current section and image loading
    └── styles/           One stylesheet per part of the page
```

## Run it locally

You need [Node.js](https://nodejs.org) 22.12 or newer.

```bash
npm install
npm run dev
```

To create the final version in `dist/` and preview it at `http://localhost:4173`:

```bash
npm run build
npm run preview
```

## Credits

- Fonts: [Bricolage Grotesque](https://github.com/ateliertriay/bricolage) and [Martian Mono](https://github.com/evilmartians/mono).
- The manga illustrations belong to their authors.
- The Muki Tattoo brand belongs to its owner. Smart Pool Guardian was built as a team.
- Technology logos belong to their respective companies.
