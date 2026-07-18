export const NAV = [
  { id: "hero", label: "Intro" },
  { id: "about", label: "About" },
  { id: "skills", label: "Stack" },
  { id: "projects", label: "Work" },
  { id: "experience", label: "Journey" },
  { id: "achievements", label: "Awards" },
  { id: "contact", label: "Contact" },
];

export const SKILLS: Record<string, string[]> = {
  Languages: ["TypeScript", "JavaScript", "Python", "Java"],
  Frontend: ["React", "React 19", "Framer Motion", "Tailwind CSS", "GSAP"],
  Backend: ["Node.js", "Express", "FastAPI", "Django"],
  "Data & AI": ["TensorFlow", "Scikit-learn", "MongoDB", "PostgreSQL", "MySQL"],
  Cloud: ["Google Cloud", "Vercel", "Supabase", "Firebase"],
  Tools: ["Git", "GitHub", "Figma", "n8n"],
};

export const PROJECTS = [
  {
    name: "DropNex",
    tag: "Product · 2025",
    blurb:
      "🚀 DropNex - Hyperlocal Commerce Platform DropNex is a full-stack platform that enables local shops to sell directly to nearby customers with real-time delivery",
    stack: ["React", "FastAPI", "PostgreSQL", "Express.js,", "Google Cloud"],
    hue: "from-cyan-300 via-teal-200 to-emerald-300",
    image: "/placeholder.jpg",
    github: "https://github.com/vinozz-dev/dropnex",
    live: "#",
  },
  {
    name: "AI Assistant",
    tag: "Applied AI · 2025",
    blurb:
      "A multimodal assistant with retrieval-augmented reasoning, voice input, and a plugin architecture for real workflows — not demos.",
    stack: ["Python", "FastAPI", "TensorFlow", "Supabase"],
    hue: "from-violet-300 via-fuchsia-200 to-pink-300",
    image: "/placeholder.jpg",
    github: "https://github.com/vinozz-dev/Ai-assistant",
    live: "#",
  },
  {
  name: "MetrOps",
  tag: "AI / ML · Smart Transportation",
  blurb:
    "An AI-powered metro operations platform that optimizes train scheduling using predictive analytics, passenger crowd forecasting, and real-time operational insights. The system improves punctuality, reduces delays, and enables data-driven decision-making through an interactive analytics dashboard.",
  stack: [
    "Python",
    "Flask",
    "FastAPI",
    "Scikit-learn",
    "Pandas",
    "NumPy",
    "REST API"
  ],
  hue: "from-cyan-400 via-blue-500 to-indigo-600",
  image: "/projects/metrops.webp",
  github: "https://github.com/yourusername/metrops",
  live: "#",
},
  {
    name: "Interactive Portfolio",
    tag: "Craft · 2026",
    blurb:
      "The experience you're inside right now — a cinematic, glass-morphic exploration of a developer's story, engineered for polish and performance.",
    stack: ["React 19", "TypeScript", "Motion", "Tailwind v4"],
    hue: "from-amber-200 via-rose-200 to-cyan-200",
    image: "/placeholder.jpg",
    github: "https://github.com",
    live: "#",
  },
];

export const EXPERIENCE = [
  {
    year: "2024 — Present",
    role: "Freelance Web Developer",
    place: "Remote · Chennai",
    detail:
      "Designing and shipping full-stack products for founders — from architecture to interface, motion, and deployment.",
  },
  {
    year: "2023 — 2027",
    role: "B.Tech, Information Technology",
    place: "Panimalar Engineering College",
    detail: "CGPA 7.01 · Focus in software systems, applied AI, and human-centered design.",
  },{

    year: "2021 — 2023",
    role: "Higher Secondary (Class XII) – Science",
    place: "Sri Sankara Matric Higher Secondary School",
    detail:
      "Score: 75% · Specialized in Computer Science with a strong foundation in programming, mathematics, and analytical problem-solving.",
  },

  {

    year: "2019 — 2021",
    role: "Secondary School (Class X)",
    place: "Sri Sankara Matric Higher Secondary School",
    detail:

      "Successfully completed secondary education with an all-round academic performance. Built an early interest in computers and technology that inspired a career in software engineering.",

  },
];

export const ACHIEVEMENTS = [

  {
    title: "National Hackathon Winner – PREST-HACK-2K25 🏆",
    sub: "PREST-HACK-2K25",
    detail: "Led the development of Dropnex, earning 1st Place in the Smart Technology, IoT & Wireless Communication category. This achievement reflects months of innovation, collaboration, and engineering excellence in building a real-world solution.",
    date: "2025",
    organization: " Sri Sai Ram Institute of Technology ",
    image: "public/achievements/National_Winner.jpg",
  },
  {
    title: "Best Paper",
    sub: "PECTAM 2026",
    detail: "📄 Led my team to secure the Best Paper Award at PECTAM 2026 among 500+ participating teams.Honored for outstanding research, technical excellence, and presenting an innovative solution with real-world impact.",

    date: "2026",
    organization: " Panimalar Engineering College",
    image: "public/achievements/Best_Paper.jpg",
  },
  {
    title: "🎯 Ideathon 4.0 Coordinator",
    sub: "Ideathon 4.0",
    detail: "Coordinated Ideathon 4.0 at Panimalar Engineering College in collaboration with Capgemini, leading the successful execution of a large-scale innovation event.Managed event operations, mentored participants, and created a platform that empowered students to transform innovative ideas into impactful solutions.",
    date: "2024",
    organization: "Panimalar Engineering College",
    image: "public/achievements/Coordinator.jpg",
  },
];

export const CERTIFICATIONS = [
  { name: "NPTEL", issuer: "NPTEL", date: "2024", id: "CRED-123", url: "#" },
  { name: "Python for Data Science, AI & Development", issuer: "IBM", date: "2025", id: "CRED-456", url: "https://www.coursera.org/account/accomplishments/verify/W9ZNGLBB8SVC" },
  { name: "Oracle OCI Foundations", issuer: "Oracle OCI", date: "2024", id: "CRED-789", url: "#" },
  { name: "British Council Aptis", issuer: "British Council Aptis", date: "2024", id: "CRED-000", url: "https://credentials.britishcouncil.org/c8d3c622-be6e-44d9-a60a-1fcfca9eea27?key=8a55801e3eb5a6095894e86de55727c7aae0a304f7b069cc2638aa3b626bbaae#acc.2Kmw3L94" },
  { name: "Google Troubleshooting and Debugging Techniques", issuer: "Google", date: "2024", id: "CRED-111", url: "https://www.coursera.org/account/accomplishments/verify/04F7S8ACATE5" },
  {name :"Google Build Dynamic User Interfaces (UI) for Websites",issuer:"google",date:"2024",id:"CRED-222",url:"#https://www.coursera.org/account/accomplishments/verify/L4CNSBSEORIS" },
  { name: "Meta Front-End Principles of UX/UI Design", issuer: "Meta", date: "2024", id: "CRED-222", url: "https://www.coursera.org/account/accomplishments/verify/YQVR6U4GL4E4" },
  { name: "NASSCOM Acquiring Data", issuer: "NASSCOM", date: "2024", id: "CRED-333", url: "https://drive.google.com/file/d/1eC_Klv8AHnjjRObQPauwwbrhQEDXr3Gi/view?usp=sharing" },
  { name: "IITM Python", issuer: "IITM", date: "2022", id: "CRED-444", url: "https://digitalskills.iitmpravartak.org.in/verify/cert/o931392l11a9Ah07jn" },
];