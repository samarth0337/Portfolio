# Samarth Dasare — Portfolio

Personal portfolio website for **Samarth Dasare**, an AI/ML & Full-Stack Engineer, built with React, TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=white&style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript&logoColor=white&style=flat-square)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white&style=flat-square)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.38-0055FF?logo=framer&logoColor=white&style=flat-square)
![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?logo=vite&logoColor=white&style=flat-square)

## Highlights

- **Dark Editorial Design** — `#0C0C0C` canvas paired with crisp `#FFFFFF` rounded-top contrast sections and the **Kanit** typeface (weights 300–900).
- **Magnetic Hero Centerpiece** — Mouse-tracking neural core orb surrounded by animated orbital rings and floating skill badges (`AI / ML`, `Full-Stack`, `93.8% CNN`, `LLM Eval`).
- **Dual-Row Scroll Marquee** — Opposing horizontal scroll-driven tracks powered by a passive scroll listener and `requestAnimationFrame`.
- **Scroll-Driven Text Reveal** — Character-by-character opacity animation in the About section built with Framer Motion `useScroll` and `useTransform`.
- **Expertise & Technical Stack** — Five numbered focus areas (`01`–`05`) plus categorized skill pills across languages, deep learning frameworks, and libraries/tools.
- **Sticky-Stacking Project Cards** — Three resume case studies that scale into a stacked deck as you scroll:
  1. **Prompt Master** — Web-based LLM prompt analysis & hybrid evaluation platform (`Python`, `TensorFlow`, `Scikit-learn`).
  2. **SupportAI** — Multi-tenant AI customer support SaaS with one-line `<script>` embedding (`Next.js`, `MongoDB`, `Scalekit`, `Framer Motion`, `Node.js`).
  3. **Brain Tumor CNN** — 4-block Sequential CNN classifying brain MRI scans with **93.8% test accuracy** (`Python`, `TensorFlow`, `Keras`, `NumPy`, `OpenCV`, `Pandas`, `Matplotlib`).
- **Experience, Education & Certifications** — Cognifyz Technologies internship, academic history, and 5 Infosys Springboard certifications.
- **Contact Modal** — Quick access to copy email, call, LinkedIn, GitHub, and `mailto:` link.

## Project Structure

```text
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── vite-env.d.ts
    └── components/
        ├── AboutSection.tsx
        ├── AnimatedText.tsx
        ├── ContactButton.tsx
        ├── ExperienceSection.tsx
        ├── FadeIn.tsx
        ├── HeroSection.tsx
        ├── HeroVisual.tsx
        ├── LiveProjectButton.tsx
        ├── Magnet.tsx
        ├── MarqueeSection.tsx
        ├── ProjectsSection.tsx
        ├── ProjectVisual.tsx
        └── ServicesSection.tsx
```

## Getting Started

### Prerequisites

- Node.js 18+ (tested with Node.js 22 LTS)
- npm 9+

### Installation & Local Development

```bash
# Clone the repository
git clone https://github.com/samarth0337/Portfolio.git
cd Portfolio

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open `http://localhost:5173` in your browser to view the site.

### Production Build

```bash
# Type-check and build for production
npm run build

# Preview the production build locally
npm run preview
```

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, Google Fonts (`Kanit`)
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Author

**Samarth Dasare**

- Email: [dasaresamarth09@gmail.com](mailto:dasaresamarth09@gmail.com)
- LinkedIn: [linkedin.com/in/samarth-dasare](https://www.linkedin.com/in/samarth-dasare)
- GitHub: [github.com/samarth0337](https://github.com/samarth0337)
- Phone: +91 9822110936

---

&copy; 2026 Samarth Dasare. All rights reserved.
