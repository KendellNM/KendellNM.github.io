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
    links: [{ label: 'Ver repositorio', href: 'https://github.com/KendellNM/Sistema-amigos-de-esperanza' }],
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
    links: [
      { label: 'Backend', href: 'https://github.com/KendellNM/Proyecto-FEDAD' },
      { label: 'Frontend TyBot', href: 'https://github.com/KendellNM/fronted-fedad' },
    ],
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
    links: [
      { label: 'Backend', href: 'https://github.com/KendellNM/P-HorariosBackend' },
      { label: 'Frontend', href: 'https://github.com/KendellNM/P-HorarioFrontend' },
    ],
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
      { label: 'Infraestructura', href: 'https://github.com/KendellNM/cloud-computing' },
    ],
  },
  {
    number: '06',
    title: 'Gestión de Alpacas',
    eyebrow: 'Android · API',
    description: 'Aplicación Android conectada a una API para gestionar ganaderos, alpacas y solicitudes desde un mismo sistema.',
    stack: ['Kotlin', 'FastAPI', 'PostgreSQL', 'Jetpack Compose', 'Room'],
    category: 'mobile',
    visual: 'mobile',
    image: '/images/projects/alpacas-inicio.jpg',
    imageAlt: 'Pantalla de inicio de Gestión de Alpacas con tareas pendientes',
    secondaryImage: {
      src: '/images/projects/alpacas-registro.jpg',
      alt: 'Pantalla Mis Alpacas con el recuento por raza de adultos y crías',
    },
    links: [
      { label: 'Backend', href: 'https://github.com/KendellNM/Proyecto-Alpacas' },
      { label: 'App Android', href: 'https://github.com/KendellNM/Alpacas-Frontend' },
    ],
  },
  {
    number: '07',
    title: 'Aprendizaje Federado',
    eyebrow: 'Simulación · Investigación',
    description: 'Simulación para evaluar cómo cambia el desempeño de una red distribuida cuando algunos nodos fallan.',
    stack: ['Python', 'PyTorch', 'Flower', 'YOLO', 'NetworkX'],
    category: 'cloud-data',
    visual: 'federated',
    image: '/images/projects/aprendizaje-federado.png',
    imageAlt: 'Visualización final de la red P2P tras los fallos y la reconfiguración',
    links: [{ label: 'Ver repositorio', href: 'https://github.com/KendellNM/Federado' }],
  },
];

export const moreProjects = [
  {
    title: 'Odoo para ISUR',
    description: 'Personalización de Odoo con módulos propios, seguridad por áreas y dashboards.',
    href: 'https://github.com/KendellNM/OdooAsin',
    type: 'ERP',
    stack: ['Odoo', 'Python', 'JavaScript', 'XML', 'SCSS'],
  },
];
