# Portfolio Personal — Fernando García

Portfolio web profesional de **Fernando García**, Desarrollador Full Stack Jr. (Laravel, React, Node.js, PostgreSQL, MySQL y Docker), egresando de la Tecnicatura Universitaria en Desarrollo Web (Universidad Nacional de San Luis).

## Stack tecnológico

- **Frontend:** React 19, TypeScript, Tailwind CSS v4, Vite
- **UI & UX:** Lucide React, Lenis Smooth Scroll, diseño responsive **dark-first** con modo claro/oscuro persistente y layout estilo Bento
- **Contacto:** Integración con EmailJS (con estados de envío inline), copia rápida de email y acceso directo a WhatsApp, LinkedIn y GitHub

## Características principales

- **Hero orientado a reclutadores IT:** propuesta de valor clara, badge de disponibilidad, descarga directa de CV y accesos rápidos a LinkedIn, GitHub y email.
- **Proyectos categorizados en formato caso de estudio:** divididos en **Producción & Clientes** y **Proyectos Académicos**, con filtros interactivos, rol concreto, resumen técnico, logros clave, badges de stack y cabeceras visuales a medida con soporte inmediato para capturas reales (`image`) y demos en vivo (`demoUrl`).
- **Trayectoria y formación alineadas al CV:** experiencia en desarrollo Full Stack freelance (DespensaApp), docencia particular, soporte técnico remoto y formación universitaria + complementaria.
- **Stack técnico categorizado:** Backend, Frontend, Bases de Datos y Herramientas y DevOps.
- **Arquitectura mantenible:** todo el contenido del portfolio está centralizado y tipado en `reactjs/src/data/portfolio.ts`.

## Estructura del proyecto

```text
portfolioFG/
├── README.md
└── reactjs/
    ├── index.html
    ├── package.json
    ├── public/
    │   ├── CV-FernandoGarcia.pdf
    │   └── assets/
    │       ├── favicon.svg
    │       ├── fotoperfil.jpg
    │       └── unsl.png
    └── src/
        ├── App.tsx
        ├── index.css
        ├── main.tsx
        ├── data/
        │   └── portfolio.ts          # Datos centralizados del portfolio
        ├── components/
        │   ├── contact-modal.tsx     # Modal de contacto con EmailJS
        │   ├── footer.tsx
        │   ├── lenis.tsx
        │   ├── navbar.tsx            # Navegación sticky + toggle de tema
        │   ├── project-preview.tsx   # Preview visual o captura de cada proyecto
        │   └── section.tsx
        └── sections/
            ├── hero-section.tsx
            ├── about-section.tsx
            ├── projects-section.tsx
            ├── experience-section.tsx
            ├── education-section.tsx
            ├── skills-section.tsx
            └── contact-section.tsx
```

## Cómo ejecutarlo en local

```bash
cd reactjs
npm install
npm run dev
```

### Scripts disponibles (dentro de `reactjs/`)

- `npm run dev` — Inicia el servidor de desarrollo con Vite.
- `npm run build` — Verifica tipos con TypeScript (`tsc -b`) y genera el build de producción en `dist/`.
- `npm run preview` — Previsualiza el build de producción en local.
- `npm run lint` — Ejecuta ESLint sobre todo el proyecto.

## Cómo agregar capturas reales o demos en vivo

Editá [`reactjs/src/data/portfolio.ts`](reactjs/src/data/portfolio.ts) dentro de `featuredProjects`:

1. Guardá tu captura en `reactjs/public/assets/` (por ejemplo `artesanos.png`).
2. Agregá `image: "/assets/artesanos.png"` y/o `demoUrl: "https://..."` en el objeto del proyecto correspondiente.

## Variables de entorno opcionales (EmailJS)

Podés configurar tus credenciales de EmailJS en `reactjs/.env`:

```env
VITE_EMAILJS_SERVICE_ID=tu_service_id
VITE_EMAILJS_TEMPLATE_ID=tu_template_id
VITE_EMAILJS_PUBLIC_KEY=tu_public_key
```

## Contacto

- **LinkedIn:** [linkedin.com/in/fernando-garcia-68b869163](https://www.linkedin.com/in/fernando-garcia-68b869163/)
- **GitHub:** [github.com/fernan597](https://github.com/fernan597)
- **Email:** fistoda97@gmail.com
