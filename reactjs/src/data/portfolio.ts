export type ProjectCategory = "produccion" | "academico";

export type ProjectPreviewVariant =
    | "despensa"
    | "inmobiliario"
    | "vehiculos"
    | "artesanos"
    | "noticias"
    | "jardin"
    | "hospital";

export interface ProjectItem {
    title: string;
    subtitle: string;
    category: ProjectCategory;
    period?: string;
    role: string;
    summary: string;
    highlights: string[];
    stack: string[];
    githubUrl?: string;
    demoUrl?: string;
    /** Etiqueta opcional cuando el proyecto no tiene repositorio público */
    accessLabel?: string;
    /** Ruta opcional en /assets/... cuando quieras reemplazar el preview por una captura real */
    image?: string;
    previewVariant: ProjectPreviewVariant;
}

export interface SecondaryProjectItem {
    title: string;
    description: string;
    stack: string[];
    githubUrl: string;
}

export interface ExperienceItem {
    title: string;
    company: string;
    location: string;
    period: string;
    badge: string;
    icon: "code" | "teaching" | "support";
    bullets: string[];
}

export interface EducationItem {
    title: string;
    institution: string;
    period: string;
    status: string;
    logo?: string;
    description: string;
    courses?: string[];
}

export interface SkillCategory {
    id: "backend" | "frontend" | "database" | "tools";
    title: string;
    subtitle: string;
    skills: string[];
}

export const profile = {
    name: "Fernando García",
    shortBrand: "FG",
    role: "Desarrollador Full Stack Jr.",
    stackHeadline: "Laravel · React · Node.js  ",
    availability: "Disponible para primer rol en equipo IT · Remoto o San Luis",
    tagline:
        "Desarrollador Full Stack Jr. con experiencia en backend (Laravel, Express.js), bases de datos relacionales (PostgreSQL, MySQL) y despliegue con Docker. Egresado de la Tecnicatura Universitaria en Desarrollo Web (UNSL, 2026).",
    location: "San Luis, Argentina",
    modality: "Remoto / Híbrido / Presencial",
    educationShort: "Téc. Univ. en Desarrollo Web (UNSL)",
    englishLevel: "Inglés B1",
    email: "fistoda97@gmail.com",
    phoneDisplay: "+54 9 266 5036447",
    whatsappUrl:
        "https://wa.me/5492665036447?text=Hola%20Fernando%2C%20vi%20tu%20portfolio%20y%20me%20gustar%C3%ADa%20contactarte.",
    githubUrl: "https://github.com/fernan597",
    linkedinUrl: "https://www.linkedin.com/in/fernando-garcia-68b869163/",
    cvUrl: "/CV-FernandoGarcia.pdf",
    photoUrl: "/assets/fotoperfil.jpg",
} as const;

export const navLinks = [
    { label: "Sobre mí", href: "#sobre-mi" },
    { label: "Proyectos", href: "#proyectos" },
    { label: "Experiencia", href: "#experiencia" },
    { label: "Educación", href: "#educacion" },
    { label: "Skills", href: "#skills" },
    { label: "Contacto", href: "#contacto" },
] as const;

export const featuredProjects: ProjectItem[] = [
    // === PRODUCCIÓN & CLIENTES ===
    {
        title: "DespensaApp",
        subtitle: "Sistema de ventas para despensas",
        category: "produccion",
        period: "2026 · Freelance",
        role: "Full Stack End-to-End",
        demoUrl: "https://despensa-app-sable.vercel.app/",
        summary:
            "Sistema de gestión de ventas para despensas (contado y a crédito), diseñado, desarrollado, testeado y desplegado en producción de punta a punta.",
        highlights: [
            "Implementé autenticación segura con Laravel Sanctum y contraseñas hasheadas.",
            "Cubrí casos de uso críticos (venta de contado y a crédito) con tests de feature en PHPUnit y documenté la API REST en Postman.",
            "Contenericé el backend con Docker para despliegue en Render y publiqué el frontend React en Vercel.",
        ],
        stack: [
            "Laravel",
            "React",
            "PostgreSQL",
            "Sanctum",
            "Docker",
            "PHPUnit",
            "Render",
            "Vercel",
        ],
        accessLabel: "Desplegado en producción · Cliente",
        previewVariant: "despensa",
        githubUrl: "https://github.com/fernan597/DespensaApp"
    },
    {
        title: "Sistema Inmobiliario",
        subtitle: "Plataforma web de gestión inmobiliaria",
        category: "produccion",
        period: "2026 · Equipo de 3",
        role: "Arquitectura Backend & Frontend",
        demoUrl: "https://negocios-inmobiliarios-six.vercel.app/",
        summary:
            "Sistema web desarrollado en equipo de 3 personas para gestionar operaciones inmobiliarias con arquitectura en capas y control granular de permisos.",
        highlights: [
            "Diseñé la arquitectura del backend con patrón DAO/Repository y capas Service, Controller y Routes por cada módulo.",
            "Implementé autenticación con JWT y autorización basada en 4 roles de usuario.",
            "Diseñé el modelo de datos en PostgreSQL, desarrollé interfaces en React y probé la API con Postman.",
        ],
        stack: ["React", "Node.js", "Express.js", "PostgreSQL", "JWT", "Postman"],
        accessLabel: "Proyecto en equipo · Repositorio privado",
        previewVariant: "inmobiliario",
        githubUrl: "https://github.com/fernan597/negocios-inmobiliarios"
    },

    // === PROYECTOS ACADÉMICOS ===
    {
        title: "Red Social para Artesanos Locales",
        subtitle: "App web desacoplada para catálogo y venta",
        category: "academico",
        role: "Full Stack & API REST",
        summary:
            "Aplicación web con arquitectura desacoplada (frontend en React + API REST en PHP) para que artesanos locales registren, gestionen y vendan su catálogo online.",
        highlights: [
            "Diseñé y normalicé el modelo relacional en MySQL para usuarios, catálogos, publicaciones e interacciones.",
            "Construí la API REST en PHP e integré el frontend en React optimizando consultas SQL para feeds y búsquedas.",
        ],
        stack: ["PHP", "React", "MySQL", "API REST", "SQL"],
        githubUrl: "https://github.com/Bautimp/PI-Artesanos",
        previewVariant: "artesanos",
    },
    {
        title: "Sistema de Alquiler de Vehículos",
        subtitle: "Plataforma MVC de inventario y reservas",
        category: "academico",
        role: "Full Stack MVC",
        summary:
            "Plataforma web MVC orientada a la gestión automatizada de inventario de vehículos y control de disponibilidad por rango de fechas.",
        highlights: [
            "Desarrollé el control de disponibilidad por fecha para administrar reservas e inventario sin superposiciones.",
            "Estructuré la aplicación bajo arquitectura MVC con CodeIgniter 4, PHP 8 e interactividad en JavaScript.",
        ],
        stack: ["CodeIgniter 4", "PHP 8", "JavaScript", "MVC"],
        accessLabel: "Proyecto académico · UNSL",
        previewVariant: "vehiculos",
        githubUrl: "https://github.com/fernan597/RentACar",
    },
    {
        title: "Sistema de Gestión de Noticias (CMS)",
        subtitle: "CMS periodístico con flujo de validación",
        category: "academico",
        role: "Full Stack MVC",
        summary:
            "Panel de administración dinámico para crear, editar, categorizar y publicar artículos periodísticos con control de permisos según rol editorial.",
        highlights: [
            "Programé un panel de administración dinámico diferenciado para editores (carga y edición) y validadores (aprobación).",
            "Estructuré la aplicación bajo arquitectura MVC con CodeIgniter 4, PHP 8, JavaScript y persistencia en MySQL.",
        ],
        stack: ["CodeIgniter 4", "PHP 8", "MySQL", "JavaScript"],
        githubUrl: "https://github.com/fernan597/GestorNoticias",
        previewVariant: "noticias",
    },
    {
        title: "Gestión Jardín de Infantes",
        subtitle: "Sistema de administración institucional",
        category: "academico",
        role: "Backend / POO",
        summary:
            "Software integral orientado a centralizar la operación diaria de una institución educativa: alumnos, asistencia y plantel docente.",
        highlights: [
            "Modelado completo bajo Programación Orientada a Objetos (encapsulamiento, herencia y modularidad).",
            "Gestión estructurada de legajos de alumnos, control de asistencia y administración de personal docente.",
        ],
        stack: ["Java", "POO", "Estructuras de Datos"],
        githubUrl: "https://github.com/fernan597/gestionJardinMaternal-Java-",
        previewVariant: "jardin",
    },
    {
        title: "Sistema de Turnos Hospitalario",
        subtitle: "Optimización de turnos médicos y pacientes",
        category: "academico",
        role: "Algoritmos & Sistemas",
        summary:
            "Aplicación de escritorio diseñada para asignar, priorizar y administrar turnos médicos cuidando rendimiento y uso de memoria.",
        highlights: [
            "Implementación de estructuras de datos en C para gestión eficiente de colas de atención y registros.",
            "Enfoque en complejidad temporal, validaciones estrictas y manejo seguro de memoria.",
        ],
        stack: ["C", "Algoritmos", "Estructuras de Datos"],
        githubUrl: "https://github.com/fernan597/sistema-turnos-hospital",
        previewVariant: "hospital",
    },
];

export const otherProjects: SecondaryProjectItem[] = [
    {
        title: "Sistema de Biblioteca",
        description:
            "Plataforma académica en Java para el control de inventario de libros, préstamos y optimización de búsquedas y registro.",
        stack: ["Java", "POO"],
        githubUrl: "https://github.com/fernan597/gestionBiblioteca",
    },
    {
        title: "Portfolio Personal",
        description:
            "Aplicación SPA moderna dark-first con layout Bento, arquitectura tipada por datos, modo claro/oscuro e integración con EmailJS.",
        stack: ["React", "TypeScript", "Tailwind CSS", "Vite"],
        githubUrl: "https://github.com/fernan597",
    },
];

export const experienceList: ExperienceItem[] = [
    {
        title: "Desarrollador Full Stack Freelance",
        company: "DespensaApp — Sistema de ventas para despensas",
        location: "San Luis / Remoto",
        period: "2026 – Presente",
        badge: "Laravel · React · Docker",
        icon: "code",
        bullets: [
            "Diseñé y desarrollé de punta a punta el sistema: arquitectura, funcionalidades y despliegue.",
            "Implementé autenticación con Laravel Sanctum y contraseñas hasheadas.",
            "Cubrí casos de uso críticos (venta de contado y a crédito) con tests de feature en PHPUnit.",
            "Documenté y probé la API REST con Postman.",
            "Contenericé el backend con Docker y lo desplegué en Render; el front-end en Vercel.",
        ],
    },
    {
        title: "Profesor Particular de Matemática y Programación",
        company: "Clases Particulares",
        location: "San Luis / Remoto",
        period: "2024 – Presente",
        badge: "Docencia · 2 años",
        icon: "teaching",
        bullets: [
            "Doy clases particulares hace 2 años, adaptando los contenidos a cada alumno y explicando conceptos técnicos con claridad.",
        ],
    },
    {
        title: "Asistente y Transfer",
        company: "Call Center Ring Work",
        location: "Remoto",
        period: "05/2024 – 04/2025",
        badge: "Experiencia Remota",
        icon: "support",
        bullets: [
            "Resolví más de 120 incidencias técnicas semanales en remoto, con 94 % de satisfacción del cliente y 15 % menos de tiempo de atención.",
        ],
    },
];

export const educationList: EducationItem[] = [
    {
        title: "Técnico Universitario en Desarrollo Web",
        institution: "Universidad Nacional de San Luis (UNSL)",
        period: "03/2023 – 11/2026",
        status: "Egresado",
        logo: "/assets/unsl.png",
        description:
            "Formación universitaria orientada a la ingeniería web, arquitectura backend, diseño de bases de datos relacionales y desarrollo de proyectos prácticos en equipo.",
    },
    {
        title: "Formación Complementaria",
        institution: "Generación T · Desarrollo Web e Idiomas",
        period: "2025 – 2026",
        status: "Finalizado",
        description:
            "Capacitación continua orientada a inteligencia artificial aplicada, ecosistema JavaScript full-stack y comunicación técnica en inglés (nivel actual B1).",
        courses: [
            "IA First — Generación T (finalizado)",
            "React y Node.js (finalizado)",
            "Inglés A2 (finalizado)",
        ],
    },
];

export const skillCategories: SkillCategory[] = [
    {
        id: "backend",
        title: "Backend",
        subtitle: "APIs REST, autenticación y arquitectura por capas",
        skills: [
            "Laravel",
            "Express.js",
            "CodeIgniter 4",
            "PHP",
            "Node.js",
            "API REST",
            "JWT",
            "Sanctum",
            "Auth por roles",
            "DAO / Repository",
        ],
    },
    {
        id: "frontend",
        title: "Frontend",
        subtitle: "Interfaces modernas, responsivas y desacopladas",
        skills: [
            "React",
            "JavaScript",
            "TypeScript",
            "HTML5",
            "CSS3",
            "Tailwind CSS",
        ],
    },
    {
        id: "database",
        title: "Bases de Datos",
        subtitle: "Modelado relacional y consultas SQL",
        skills: ["PostgreSQL", "MySQL", "SQL", "Diseño de modelos"],
    },
    {
        id: "tools",
        title: "Herramientas y DevOps",
        subtitle: "Contenedores, testing, despliegue y metodologías ágiles",
        skills: [
            "Docker",
            "Git",
            "GitHub",
            "Postman",
            "PHPUnit",
            "Vercel",
            "Render",
            "Scrum",
            "Kanban",
        ],
    },
];
