import { Project, Skill, Education, Testimonial } from './types';
import Photo from "./assets/images/Photo.jpeg";

export const PERSONAL_BIO = {
  name: "Anjali Pardhi",
  title: "Full Stack Developer",
  about: "I'm Anjali Pardhi, a B.Tech graduate (2025) and an aspiring Full Stack Developer passionate about building modern web applications. I work with React, Node.js, Express.js, JavaScript, and MySQL to create responsive and user-friendly solutions.My projects include a 3D Portfolio Website, a House Rental Management System with authentication and database integration, and other full-stack applications that showcase my skills in frontend, backend, and database development. I am eager to contribute to real-world projects while continuously improving my technical skills.",
  // photo: "/src/assets/images/designer_avatar_1784820654681.jpg",
  photo: Photo,
  yearsOfExperience: 6,
  projectsCompleted: 42,
  clientSatisfaction: "100%",
  currentFocus: "Procedural character-to-environment physical interaction and real-time WebGL mechanics."
};

export const PROJECTS: Project[] = [
  {
    id: "Crypto view",
    title: "Cryptocurrency Data Tracker",
    liveLink: "https://lucent-marshmallow-bd00e1.netlify.app/",
    category: "Web Development",
    description: "A responsive web application that provides real-time cryptocurrency prices, market trends, and detailed coin information using a public cryptocurrency API.",
    longDescription: "This project is a cryptocurrency tracking application built using React and REST APIs. It allows users to search for cryptocurrencies, view live prices, market capitalization, 24-hour price changes, trading volume, and other essential market data. The application features a clean, responsive interface with dynamic data fetching, making it easy for users to stay updated on the latest cryptocurrency market trends.",
    role: "Full Stack Developer",
    tools: ["React.js",
    "JavaScript",
    "REST API",
    "HTML5",
    "CSS3",
    "Bootstrap"],
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGDSdZALLNFRaUOzgVvnXn1rrHzlAibySdgNEVi87XQwVhOvaPLAFOPOK2&s=10",
    stats: [
      { label: "API Integration", value: "Live Data" },
    { label: "Responsive Design", value: "100%" },
    { label: "Technologies", value: "React + REST API" }
    ],
    client: "Personal Project",
    year: "2025",
    interactivePreset: "cube"
  },
  {
  id: "finance-dashboard",
  title: "Finance Dashboard",

  liveLink: "https://finance-dashboard-yjqo.onrender.com/",

  category: "Full Stack Development",

  description:
    "A responsive finance dashboard for tracking balance, income, and expenses with interactive charts and transaction management.",

  longDescription:
    "A full-stack finance dashboard built using React.js, Tailwind CSS, Node.js, and Express.js. The application allows users to track income, expenses, and account balance through an intuitive dashboard with interactive charts powered by Recharts. It includes transaction management features such as adding, editing, deleting, searching, and filtering transactions. The project also implements role-based access (Admin/Viewer) and integrates REST APIs for real-time data handling.",

  role: "Full Stack Developer",

  tools: [
    "React.js",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "REST API",
    "Recharts"
  ],

  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9PM6K4NbMg7qaZ6-P5OV9X4Dfo2CrDj_sB0Rr-JtLTQ&s=10", 

  stats: [
    { label: "Dashboard", value: "Responsive UI" },
    { label: "Transactions", value: "CRUD Operations" },
    { label: "Charts", value: "Recharts" }
  ],

  client: "Personal Project",

  year: "2025",

  interactivePreset: "cube"
},
  {
  id: "ai-image-generator",

  title: "AI Image Generator",

  liveLink: "https://easy-ai-image-generator.netlify.app/",

  category: "Full Stack Development",

  description:
    "A full-stack AI-powered web application that generates images from text prompts using the Hugging Face Stable Diffusion API.",

  longDescription:
    "Developed a full-stack AI Image Generator using React.js, Node.js, Express.js, MongoDB, and Tailwind CSS. The application allows users to generate AI images by entering text prompts through the Hugging Face Stable Diffusion API. Built secure REST APIs for image generation and post management, integrated MongoDB with Mongoose for storing generated images, and designed a responsive, modern user interface for a seamless user experience.",

  role: "Full Stack Developer",

  tools: [
    "React.js",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Mongoose",
    "Hugging Face API",
    "REST API"
  ],

  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxMWnEdlK_3SG63mOUAlldTn6diSnhIxhoBwx-aL_wlL0jpXlc6t026Zo&s=10", 

  stats: [
    { label: "AI Model", value: "Stable Diffusion" },
    { label: "Database", value: "MongoDB" },
    { label: "Architecture", value: "Full Stack" }
  ],

  client: "Personal Project",

  year: "2025",

  interactivePreset: "particle"
}
  
];

// export const SKILLS: Skill[] = [
//   {
//     name: "Character Rigging & Anatomy",
//     level: 95,
//     category: "Character Animation",
//     description: "Highly complex biomechanical rigging, dual-quaternion skin weighting, and anatomical skeletal reconstruction.",
//     color: "#a855f7" // Purple
//   },
//   {
//     name: "Keyframe Cinematic Performance",
//     level: 92,
//     category: "Character Animation",
//     description: "Expressive facial keyframing, physical weight logic, and rapid secondary motion choreographies.",
//     color: "#ec4899" // Pink
//   },
//   {
//     name: "Procedural Particle Dynamics",
//     level: 88,
//     category: "Visual Effects",
//     description: "Houdini simulations (Vellum, Pyro, FLIP solver), custom Niagara emitter setups, and wind/force fields.",
//     color: "#3b82f6" // Blue
//   },
//   {
//     name: "Subdivision Modeling & Texturing",
//     level: 85,
//     category: "3D Art & Modeling",
//     description: "Clean hard-surface topologies, organic sculpture modeling, and layered PBR material texturing.",
//     color: "#14b8a6" // Teal
//   },
//   {
//     name: "Real-time Shader Engineering",
//     level: 80,
//     category: "Technical Pipeline",
//     description: "HLSL/GLSL node shaders, custom vertex displacement maps, and camera projection coordinate maps.",
//     color: "#f59e0b" // Amber
//   },
//   {
//     name: "Scripting & Automation (Python/VEX)",
//     level: 78,
//     category: "Technical Pipeline",
//     description: "Maya command scripting, procedural node generation, pipeline exporter tool creation.",
//     color: "#10b981" // Emerald
//   },
//   // FRONTEND & WEB
//   {
//     name: "React.js",
//     level: 94,
//     category: "Frontend & Web",
//     description: "Building reactive, modular SPAs with modern state management, hooks, custom animations, and responsive layouts.",
//     color: "#06b6d4" // Cyan
//   },
//   {
//     name: "JavaScript (ES6+)",
//     level: 95,
//     category: "Frontend & Web",
//     description: "Asynchronous programming models, functional logic, DOM structures, and dynamic WebGL render controls.",
//     color: "#eab308" // Yellow
//   },
//   {
//     name: "Tailwind CSS",
//     level: 96,
//     category: "Frontend & Web",
//     description: "Designing high-fidelity, utility-first interfaces with complex layouts, custom extensions, and elegant dark/light themes.",
//     color: "#38bdf8" // Light Blue
//   },
//   {
//     name: "HTML5 / Canvas API",
//     level: 92,
//     category: "Frontend & Web",
//     description: "Semantic structures paired with high-performance 2D/3D math rendering directly inside HTML Canvas contexts.",
//     color: "#f97316" // Orange
//   },
//   // BACKEND & DATABASE
//   {
//     name: "Node.js Runtime",
//     level: 89,
//     category: "Backend & Database",
//     description: "Scalable event-driven network architectures, custom filesystem streams, and high-concurrency microservices.",
//     color: "#22c55e" // Green
//   },
//   {
//     name: "Express.js Framework",
//     level: 90,
//     category: "Backend & Database",
//     description: "Architecting modular, robust API routing layers, security middlewares, and server-side rendering pipelines.",
//     color: "#64748b" // Slate
//   },
//   {
//     name: "RESTful API Architecture",
//     level: 91,
//     category: "Backend & Database",
//     description: "Designing structured resource endpoints with stateless communications, token authentications, and clear payload specifications.",
//     color: "#0d9488" // Teal
//   },
//   {
//     name: "API Integration Pipeline",
//     level: 93,
//     category: "Backend & Database",
//     description: "Orchestrating high-performance secure third-party pipelines, webhooks, and complex gateway synchronizations.",
//     color: "#a855f7" // Purple
//   },
//   {
//     name: "MySQL Relational DB",
//     level: 85,
//     category: "Backend & Database",
//     description: "Designing normalized relational schemas, index optimizations, transaction isolation levels, and complex SQL joins.",
//     color: "#0284c7" // Blue
//   },
//   {
//     name: "MongoDB Document DB",
//     level: 84,
//     category: "Backend & Database",
//     description: "Working with flexible, highly scalable document collections, aggregation pipelines, and custom geospatial queries.",
//     color: "#16a34a" // Green
//   },
//   {
//     name: "C++ Programming",
//     level: 82,
//     category: "Backend & Database",
//     description: "Developing high-performance standalone scripts, core graphic algorithms, memory-managed pipelines, and game logic.",
//     color: "#2563eb" // Blue
//   },
//   // DESIGN & UTILITIES
//   {
//     name: "Figma UI/UX Engine",
//     level: 93,
//     category: "Design & Utilities",
//     description: "Crafting modern design systems, comprehensive component libraries, auto-layout grids, and high-fidelity vector wireframes.",
//     color: "#f43f5e" // Rose
//   },
//   {
//     name: "Canva Design Studio",
//     level: 88,
//     category: "Design & Utilities",
//     description: "Rapid high-impact marketing layout generation, social graphics design, and asset assembly for interactive displays.",
//     color: "#06b6d4" // Cyan
//   },
//   {
//     name: "Exal (Advanced Sheets & Analytics)",
//     level: 86,
//     category: "Design & Utilities",
//     description: "Managing project roadmaps, resource planning pipelines, complex financial projections, and interactive database scripts.",
//     color: "#15803d" // Dark Green
//   }
// ];

export const EDUCATIONS: Education[] = [
  {
  id: "edu-1",
  degree: "Bachelor of Technology (B.Tech) in Computer Science & Engineering",
  institution: "Gyan Ganga College of Technology, Jabalpur",
  period: "2021 - 2025",
  achievements: [
    "Graduated with a CGPA of 8.3.",
    "Developed multiple full-stack web applications using React.js, Node.js, Express.js, MongoDB, and MySQL.",
    "Strengthened problem-solving and programming skills through academic projects and hands-on development."
  ],
  grade: "CGPA: 8.3"
}
];

