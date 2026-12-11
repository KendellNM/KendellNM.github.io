export type Project = {
  number: string;
  title: string;
  eyebrow: string;
  description: string;
  stack: string[];
  category: 'fullstack' | 'mobile' | 'cloud-data';
  visual: string;
  visualLabel?: string;
  image?: string;
  imageAlt?: string;
  secondaryImage?: { src: string; alt: string };
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    number: '01',
    title: 'Amigos de Esperanza',
    eyebrow: 'Aplicación web · Gestión',
    description: 'CRM de seguimiento con Laravel, React e Inertia.js. Incluye historial de asignaciones y un dashboard con estadísticas (rankings, comparativo mensual) calculadas con procedimientos almacenados en MySQL.',
    stack: ['Laravel', 'PHP', 'React', 'TypeScript', 'Tailwind CSS', 'Inertia.js'],
    category: 'fullstack',
    visual: 'dashboard',
    image: '/images/projects/amigos-de-esperanza.jpg',
    imageAlt: 'Panel de Misión de Amigos de Esperanza con datos de prueba',
    links: [],
  },
  {
    number: '02',
    title: 'Seguimiento y Control de Prácticas',
    eyebrow: 'Prácticas preprofesionales',
    description: 'App para registrar empresas y consultar las prácticas de los estudiantes.',
    stack: ['React', 'Java 17', 'Spring Boot', 'Spring Data JPA', 'MySQL'],
    category: 'fullstack',
    visual: 'workflow',
    image: '/images/projects/practicas.jpg',
    imageAlt: 'Pantalla para elegir una empresa, con cinco empresas de demostración',
    links: [
      { label: 'Frontend', href: 'https://github.com/KendellNM/frontedSoftware' },
      { label: 'Backend', href: 'https://github.com/KendellNM/Software-Seguimiento-Control' },
    ],
  },
  {
    number: '03',
    title: 'FEDAD',
    eyebrow: 'Backend · Microservicios',
    description: 'Servicios de usuarios, prácticas y notificaciones. El frontend incluido es TyBot.',
    stack: ['Java', 'Spring Boot', 'Spring Cloud', 'Eureka', 'Keycloak', 'PostgreSQL', 'MySQL', 'Redis', 'Kafka'],
    category: 'fullstack',
    visual: 'network',
    visualLabel: 'FEDAD',
    links: [],
  },
  {
    number: '04',
    title: 'Horarios Universitarios',
    eyebrow: 'Automatización · Educación',
    description: 'Generación de horarios y asignación de aulas para reducir el trabajo manual de planificación académica.',
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Rust', 'React', 'TypeScript'],
    category: 'fullstack',
    visual: 'schedule',
    image: '/images/projects/horarios.jpg',
    imageAlt: 'Panel de gestión de aulas, laboratorios y auditorios del sistema Orbix',
    links: [],
  },
  {
    number: '05',
    title: 'Proyecto Cloud ISUR',
    eyebrow: 'Infraestructura · Cloud',
    description: 'Caso académico (empresa ficticia). Landing de ISUR con un despliegue en S3 y CloudFront definido en Terraform. El repositorio documenta la arquitectura híbrida del proyecto.',
    stack: ['AWS', 'Azure', 'OCI', 'Cloudflare', 'Terraform / HCL'],
    category: 'cloud-data',
    visual: 'cloud',
    image: '/images/projects/isur-landing.jpg',
    imageAlt: 'Página de inicio de ISUR con un ejemplo de despliegue en la nube',
    links: [
      { label: 'Código de la landing', href: 'https://github.com/KendellNM/ISUR' },
    ],
  },
];

export const moreProjects: { title: string; description: string; href?: string; type: string; stack: string[] }[] = [
  {
    title: 'Gestión de Alpacas',
    description: 'App Android (Kotlin, Jetpack Compose) con API en FastAPI y PostgreSQL para gestionar ganaderos y alpacas.',
    href: 'https://github.com/KendellNM/Alpacas-Frontend',
    type: 'MOBILE',
    stack: ['Kotlin', 'FastAPI', 'PostgreSQL'],
  },
  {
    title: 'Aprendizaje Federado',
    description: 'Simulación en Python (PyTorch, Flower, YOLO) del desempeño de una red distribuida cuando algunos nodos fallan. Repositorio privado.',
    type: 'INVESTIGACIÓN',
    stack: ['Python', 'PyTorch', 'Flower'],
  },
  {
    title: 'Odoo para ISUR',
    description: 'Personalización de Odoo con módulos propios, seguridad por áreas y dashboards.',
    href: 'https://github.com/KendellNM/OdooAsin',
    type: 'ERP',
    stack: ['Odoo', 'Python', 'JavaScript', 'XML', 'SCSS'],
  },
];
