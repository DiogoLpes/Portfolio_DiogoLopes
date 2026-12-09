// ─────────────────────────────────────────────────────────────────────────────
// All the content of the portfolio lives in this file.
// Edit the text here and the whole site updates — no need to touch components.
// Leave a link empty ('') to hide it from the page.
// ─────────────────────────────────────────────────────────────────────────────

export const profile = {
  name: 'Diogo Lopes',
  role: 'Junior Web Developer',
  headline:
    'I turn ideas into clean, functional interfaces, backed by reliable, well-structured backends.',
  intro:
    'Web Programming student at ETIC Algarve with a frontend-first mindset and hands-on full-stack experience.',
  availability: 'Open to internships & junior roles',
  email: 'diogolopes285@gmail.com',
  github: 'https://github.com/DiogoLpes',
  linkedin: 'https://www.linkedin.com/in/diogolopess',
}

// Shown in the "code card" next to the hero text.
export const heroCard = {
  focus: ['Frontend', 'Full-stack'],
  stack: ['React', 'Next.js', 'Django'],
  openTo: ['Internships', 'Junior roles'],
}

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export const about = {
  paragraphs: [
    'I’m a Web Programming student with a strong interest in frontend development and solid experience working across the full stack.',
    'I enjoy transforming ideas into clean, functional interfaces while making sure the backend behind them is reliable and well structured.',
  ],
  facts: [
    {
      label: 'Education',
      value: 'Web Programming Course',
      detail: '2-year programme · ETIC Algarve',
    },
    {
      label: 'Focus',
      value: 'Frontend-oriented',
      detail: 'Comfortable across the full stack',
    },
    {
      label: 'Looking for',
      value: 'Internships & junior roles',
      detail: 'Frontend, backend or full-stack web development',
    },
  ],
  doing: [
    'Building responsive interfaces with HTML, CSS, React and Next.js',
    'Creating and consuming APIs with Python, FastAPI and Django',
    'Collaborating with Git & GitHub on team projects',
    'Using Docker & Docker Compose for development environments',
  ],
  goals: [
    'Gain real-world experience in web development',
    'Sharpen my frontend skills inside a full-stack environment',
    'Learn best practices from experienced developers',
    'Contribute to meaningful projects while growing technically',
  ],
}

export const skills = [
  {
    title: 'Frontend',
    items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    items: ['Python', 'Django', 'FastAPI', 'PostgreSQL', 'Prisma', 'REST APIs'],
  },
  {
    title: 'Tools & DevOps',
    items: ['Git', 'GitHub', 'Docker', 'Docker Compose', 'Kubernetes', 'Terraform', 'VS Code'],
  },
]

export const projects = [
  {
    title: 'TS Pneus',
    kind: 'Full-stack · Next.js',
    summary:
      'A management platform for a tyre and auto workshop, covering quotes, appointments, users and vehicles in a fast, professional dashboard.',
    highlights: [
      'Next.js 14 App Router with TypeScript',
      'Authentication with NextAuth.js and the Prisma adapter',
      'CRUD API and actions on PostgreSQL via Prisma',
      'Dark, glassmorphism UI built with Tailwind CSS',
    ],
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'NextAuth', 'Prisma', 'PostgreSQL'],
    live: 'https://tspneus.vercel.app',
    code: 'https://github.com/DiogoLpes/FrontEnd2_Project',
  },
  {
    title: 'TaskTrek',
    kind: 'Frontend · Vanilla JS',
    summary:
      'A to-do app with full CRUD against a mock REST API, built without a framework and tuned for performance and accessibility.',
    highlights: [
      'Create, read, update, complete and delete tasks',
      'Form validation and date picking with Flatpickr',
      'Responsive layout with Bootstrap and custom media queries',
      'Lighthouse scores above 90, PWA manifest and a custom web component',
    ],
    tags: ['JavaScript', 'HTML', 'CSS', 'Bootstrap', 'PWA'],
    live: 'https://diogolpes.github.io/frontend1-project/',
    code: 'https://github.com/DiogoLpes/frontend1-project',
  },
  {
    title: 'Library Management System',
    kind: 'Backend · Django',
    summary:
      'A web application to run a library: book inventory, users and borrowing, with separate interfaces for librarians and readers.',
    highlights: [
      'Relational schema for users, books, categories and loans',
      'Many-to-many categories and a borrowing junction table',
      'Admin and standard-user roles',
      'Infrastructure provisioned as code with Terraform',
    ],
    tags: ['Django', 'Python', 'PostgreSQL', 'Terraform', 'Docker'],
    code: 'https://github.com/DiogoLpes/Practical-Exercise-Terraform',
  },
  {
    title: 'Library on Kubernetes',
    kind: 'DevOps · Kubernetes',
    summary:
      'The same library system as a cloud-native 3-tier application, fully orchestrated on Kubernetes.',
    highlights: [
      'Django web tier running as a Deployment with 2 replicas',
      'PostgreSQL 17 on a StatefulSet with a headless Service',
      'Dependencies managed with Poetry',
      'One-command setup with Make, tested on Minikube',
    ],
    tags: ['Kubernetes', 'Django', 'PostgreSQL', 'Docker', 'Poetry', 'Make'],
    code: 'https://github.com/DiogoLpes/Practical-Exercise-Kubernetes-3-Tier-Web-Application',
  },
]

export const contact = {
  heading: 'Let’s build something together.',
  text: 'I’m looking for an internship or junior role in frontend, backend or full-stack web development. If you have an opportunity or just want to say hello, my inbox is open.',
}
