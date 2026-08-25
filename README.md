# Xynysys Effects Monorepo

A motion-first Xynysys software-company website built as a React + Node monorepo.

## Stack
- React + Vite
- Three.js + React Three Fiber + Drei
- GSAP + ScrollTrigger
- Framer Motion
- Lenis smooth scrolling
- Node + Express API
- Shared package for route/content contracts

## Run
```bash
npm install
npm run dev
```

Web: http://localhost:5173
API: http://localhost:8787

## Production build
```bash
npm run build
npm run start
```

## Motion architecture
The fixed `SystemWorld` canvas survives across the homepage scroll. Each section declares a scene index. GSAP ScrollTrigger updates the active scene and the Three.js camera/object rig interpolates toward a new composition, creating the feeling of one graphic travelling across sections rather than independent decorative visuals.

Reduced-motion users automatically receive a restrained version of the experience.
