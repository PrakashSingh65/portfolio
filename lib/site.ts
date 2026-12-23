export const SITE = {
  name: "Prakash Singh",
  shortName: "PS",
  role: "Full-Stack Developer",
  tagline:
    "I build scalable web applications, intelligent AI-powered products, and modern digital experiences.",
  heroRoles: [
    "Full-Stack Developer",
    "AI Engineer",
    "Backend Developer",
    "SaaS Builder",
  ],
  email: "pratapsing5656@gmail.com",
  location: "Varanasi, Uttar Pradesh, India",
  availability: "Available for opportunities",
  education: {
    degree: "Master of Computer Applications (MCA)",
    institution: "GD Goenka University",
    focus: "Full-Stack Web Engineering, Distributed APIs & Applied AI Systems",
  },
  educationHistory: [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "GD Goenka University",
      status: "Completed · 2026",
      focus: "Full-Stack Web Engineering, Distributed APIs & Applied AI Systems",
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Kanpur Institute of Technology",
      status: "Completed",
      focus: "Computer Applications, Programming Foundations, Databases & Software Development",
    },
  ],
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://prakashsingh.dev",
  socials: {
    github: "https://github.com/PrakashSingh65",
    githubHandle: "PrakashSingh65",
    linkedin: "https://www.linkedin.com/in/prakash-singh-rajput-a89a15243/",
    x: "https://x.com/Prakash89795230",
    xHandle: "@Prakash89795230",
    instagram: "https://www.instagram.com/coderps6/",
  },
  navLinks: [
    { label: "Home", href: "/#home", sectionId: "home" },
    { label: "About", href: "/#about", sectionId: "about" },
    { label: "Expertise", href: "/#expertise", sectionId: "expertise" },
    { label: "Projects", href: "/#projects", sectionId: "projects" },
    { label: "Experience", href: "/#experience", sectionId: "experience" },
    { label: "Certificates", href: "/#certificates", sectionId: "certificates" },
    { label: "Contact", href: "/#contact", sectionId: "contact" },
  ],
} as const;

export const ABOUT_PILLARS = [
  {
    index: "01",
    title: "Full-Stack Development",
    description:
      "Building complete web applications from responsive frontend experiences to reliable backend architecture.",
  },
  {
    index: "02",
    title: "AI Engineering",
    description:
      "Developing intelligent applications using LLMs, agents, RAG pipelines, and practical AI integrations.",
  },
  {
    index: "03",
    title: "Scalable Systems",
    description:
      "Designing clean APIs, resilient database schemas, and asynchronous processing workflows.",
  },
] as const;

export const EXPERTISE_CATEGORIES = [
  {
    index: "01",
    title: "Frontend Engineering",
    description:
      "Fast, accessible, type-safe interfaces engineered for visual clarity, responsive ergonomics, and clean state management.",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    index: "02",
    title: "Backend Engineering",
    description:
      "Structured APIs, authentication flows, and server-side services built for maintainability and predictable behavior.",
    technologies: ["Python", "FastAPI", "Node.js", "Express.js", "REST APIs"],
  },
  {
    index: "03",
    title: "AI Engineering",
    description:
      "Production-minded AI workflows combining retrieval-augmented generation, vector search, tool use, and streaming UX.",
    technologies: ["LangChain", "LangGraph", "RAG", "Gemini", "Pinecone"],
  },
  {
    index: "04",
    title: "Database Engineering",
    description:
      "Relational and document data modeling tuned for query clarity, indexing discipline, and reliable persistence.",
    technologies: ["PostgreSQL", "MongoDB", "MySQL", "Mongoose"],
  },
  {
    index: "05",
    title: "DevOps & Infrastructure",
    description:
      "Containerized development, disciplined version control, and streamlined deployments across modern cloud platforms.",
    technologies: ["Docker", "Git", "GitHub", "Vercel", "Render"],
  },
] as const;

export const FALLBACK_SKILLS_BY_CATEGORY: Array<{
  category: string;
  items: string[];
}> = [
  {
    category: "frontend",
    items: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Redux Toolkit", "HTML5", "CSS3"],
  },
  {
    category: "backend",
    items: ["Node.js", "FastAPI", "Express.js", "REST APIs", "JWT Auth"],
  },
  {
    category: "database",
    items: ["MongoDB", "PostgreSQL", "MySQL"],
  },
  {
    category: "ai & agents",
    items: ["LangChain", "LangGraph", "Gemini AI", "Pinecone", "RAG"],
  },
  {
    category: "language",
    items: ["TypeScript", "JavaScript", "Python", "SQL"],
  },
  {
    category: "tools",
    items: ["Docker", "Git", "GitHub", "Postman", "Vercel", "Render"],
  },
];

export function optimizeCloudinaryUrl(url?: string, width = 1200): string {
  if (!url) return "";
  if (url.includes("res.cloudinary.com") && url.includes("/upload/")) {
    return url.replace("/upload/", `/upload/f_auto,q_auto,w_${width}/`);
  }
  return url;
}
