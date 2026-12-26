export const CATEGORIES = [
    { id: "languages", label: "Languages", lane: 0 },
    { id: "frontend", label: "Frontend", lane: 0 },
    { id: "backend", label: "Backend", lane: 0 },
    { id: "databases", label: "Databases", lane: 0 },
    { id: "mobile", label: "Mobile", lane: 1 },
    { id: "ai", label: "AI & Intelligence", lane: 1 },
    { id: "graphics", label: "3D & Graphics", lane: 1 },
    { id: "tools", label: "Tools & Platforms", lane: 1 },
    { id: "integrations", label: "Embedded & IoT", lane: 1 },
];
export const PROJECTS = {
    attenix: { name: "ATTENIX", about: "Smart academic attendance management platform at ETA HELIX" },
    "v2v-connect": { name: "V2V Connect", about: "Intelligent vehicle-to-vehicle communication prototype (TECHgium Top 200)" },
    beatflow: { name: "Beatflow", about: "Android music app with Liquid Glass UI and synchronized lyrics" },
    portfolio: { name: "This portfolio", about: "The site you are exploring" },
};
export const TECHNOLOGIES = [
    // Languages
    {
        id: "python", name: "Python", lines: ["Python"], category: "languages", icon: "python",
        description: "Versatile language for AI/ML, backend services, automation, and engineering workflows.",
        used: ["AI/ML experimentation and LegalTech intelligence", "Scripting and embedded data processing"],
        projects: ["v2v-connect"],
    },
    {
        id: "javascript", name: "JavaScript", lines: ["JavaScript"], category: "languages", icon: "javascript",
        description: "The language of the web, running in the browser and on the server with Node.js.",
        used: ["Interactive web platforms and college/IEEE web infrastructure"],
        projects: ["attenix"],
    },
    {
        id: "typescript", name: "TypeScript", lines: ["TypeScript"], category: "languages", icon: "typescript",
        description: "JavaScript with static types, so errors surface while the code is being written.",
        used: ["Interface, scenes and state of this portfolio", "Full-stack web application development"],
        projects: ["attenix", "portfolio"],
    },
    {
        id: "java", name: "Java", lines: ["Java"], category: "languages", icon: "java",
        description: "Object-oriented language for backend services and Android ecosystems.",
        fits: ["Backend services and enterprise APIs", "Android platform tooling"],
    },
    // Frontend
    {
        id: "react", name: "React.js", lines: ["React.js"], category: "frontend", icon: "react",
        description: "Library for building user interfaces from reusable components.",
        used: ["Role-based dashboards and academic analytics", "The interface layer of this portfolio"],
        projects: ["attenix", "portfolio"],
    },
    {
        id: "nextjs", name: "Next.js", lines: ["Next.js"], category: "frontend", icon: "nextjs",
        description: "React framework with routing, rendering and an optimised production build.",
        used: ["The application framework of this portfolio", "Modern full-stack web applications"],
        projects: ["portfolio"],
    },
    {
        id: "vite", name: "Vite", lines: ["Vite"], category: "frontend", icon: "vite",
        description: "Build tool and development server for modern web projects.",
        fits: ["Fast development and production bundling for React apps"],
    },
    {
        id: "htmlcss", name: "HTML / CSS", lines: ["HTML", "/ CSS"], category: "frontend", icon: "htmlcss",
        description: "The structure and the styling of every page on the web.",
        used: ["Official college and IEEE Student Branch websites", "Responsive web layouts"],
    },
    {
        id: "tailwind", name: "Tailwind CSS", lines: ["Tailwind", "CSS"], category: "frontend", icon: "tailwind",
        description: "Utility-first CSS framework for composing designs directly in markup.",
        used: ["Responsive UI styling in web platforms and this portfolio"],
        projects: ["attenix", "portfolio"],
    },
    {
        id: "framer-motion", name: "Framer Motion", lines: ["Framer", "Motion"], category: "frontend", icon: "framer",
        description: "Animation library for React components, gestures and layout changes.",
        fits: ["Component and page transitions", "Interactive UI motion"],
    },
    // Backend
    {
        id: "nodejs", name: "Node.js", lines: ["Node.js"], category: "backend", icon: "node",
        description: "JavaScript runtime for servers, APIs, and real-time applications.",
        used: ["Server-side application logic and APIs"],
        projects: ["attenix"],
    },
    {
        id: "express", name: "Express.js", lines: ["Express.js"], category: "backend", icon: "express",
        description: "Minimal web framework for Node.js servers and REST APIs.",
        used: ["Backend routes, role-based access, and data APIs"],
        projects: ["attenix"],
    },
    {
        id: "rest-apis", name: "REST APIs", lines: ["REST APIs"], category: "backend", icon: "restapi",
        description: "An architectural style for exposing resources and operations over HTTP.",
        used: ["Centralized academic data management and platform integrations"],
        projects: ["attenix"],
    },
    // Databases
    {
        id: "postgresql", name: "PostgreSQL", lines: ["PostgreSQL"], category: "databases", icon: "postgresql",
        description: "Relational database with strong consistency and a rich SQL feature set.",
        fits: ["Structured institutional and academic data storage"],
    },
    {
        id: "mongodb", name: "MongoDB", lines: ["MongoDB"], category: "databases", icon: "mongodb",
        description: "Document database that stores data as flexible, JSON-like records.",
        fits: ["Document-shaped application data", "Rapidly evolving schemas"],
    },
    {
        id: "firebase", name: "Firebase", lines: ["Firebase"], category: "databases", icon: "firebase",
        description: "Google's app development platform with hosted backend and realtime services.",
        fits: ["Authentication, realtime sync, and mobile/web backends"],
    },
    {
        id: "sqlite", name: "SQLite", lines: ["SQLite"], category: "databases", icon: "sqlite",
        description: "Embedded relational database that lives in a single file.",
        used: ["Offline media caching and local storage on Android"],
        projects: ["beatflow"],
    },
    // Mobile
    {
        id: "android", name: "Android Development", lines: ["Android", "Development"], category: "mobile", icon: "android",
        description: "Building native applications for Android phones with modern UI and audio pipelines.",
        used: ["Beatflow music player with Liquid Glass UI, Material You, and offline downloads"],
        projects: ["beatflow"],
    },
    {
        id: "xml", name: "XML / Compose", lines: ["XML /", "Compose"], category: "mobile", icon: "xml",
        description: "Declarative and markup-based UI toolkits for native Android interfaces.",
        used: ["Kotlin & Jetpack Compose UI architecture for Beatflow"],
        projects: ["beatflow"],
    },
    // AI and Intelligence
    {
        id: "ai-llm", name: "AI / ML & LLMs", lines: ["AI / ML", "& LLMs"], category: "ai", icon: "ai",
        description: "Applying machine learning and language models to real-world engineering problems.",
        used: ["ETA HELIX LegalTech AI initiative for accessible Indian law", "Intelligent telemetry & safety systems"],
    },
    {
        id: "gemini", name: "Gemini", lines: ["Gemini"], category: "ai", icon: "gemini",
        description: "Google's family of multimodal models, available through an API.",
        fits: ["Multimodal reasoning, search, and conversational AI features"],
    },
    {
        id: "huggingface", name: "Hugging Face", lines: ["Hugging", "Face"], category: "ai", icon: "huggingface",
        description: "Platform and inference ecosystem for open machine learning models.",
        fits: ["Experimenting with and deploying open ML models"],
    },
    // 3D and graphics
    {
        id: "threejs", name: "Three.js", lines: ["Three.js"], category: "graphics", icon: "three",
        description: "JavaScript library for 3D scenes in the browser.",
        used: ["The 3D worlds of this portfolio", "Custom render passes and particle systems"],
        projects: ["portfolio"],
    },
    {
        id: "r3f", name: "React Three Fiber", lines: ["React Three", "Fiber"], category: "graphics", icon: "three",
        description: "React renderer for Three.js: 3D scenes written as components.",
        used: ["One persistent canvas for every chapter of this portfolio"],
        projects: ["portfolio"],
    },
    {
        id: "webgl", name: "WebGL", lines: ["WebGL"], category: "graphics", icon: "webgl",
        description: "Browser API for GPU-accelerated graphics.",
        used: ["Real-time rendering of this portfolio's environments"],
        projects: ["portfolio"],
    },
    {
        id: "glsl", name: "GLSL / Shaders", lines: ["GLSL /", "Shaders"], category: "graphics", icon: "glsl",
        description: "The language of GPU programs that place vertices and colour pixels.",
        used: ["Custom shaders for nebulae, planets and particles", "The black hole on this page"],
        projects: ["portfolio"],
    },
    // Tools and platforms
    {
        id: "figma", name: "UI/UX & Figma", lines: ["UI/UX &", "Figma"], category: "tools", icon: "figma",
        description: "Designing intuitive, accessible interfaces and interactive product prototypes.",
        used: ["Product design and user experience for ATTENIX and Beatflow"],
        projects: ["attenix", "beatflow"],
    },
    {
        id: "git", name: "Git", lines: ["Git"], category: "tools", icon: "git",
        description: "Distributed version control for tracking and merging changes.",
        used: ["Collaborative development across ETA HELIX and college projects"],
        projects: ["attenix", "beatflow", "portfolio"],
    },
    {
        id: "github", name: "GitHub", lines: ["GitHub"], category: "tools", icon: "github",
        description: "Hosting and collaboration platform for Git repositories.",
        used: ["Open-source and team collaboration"],
        projects: ["beatflow", "portfolio"],
    },
    {
        id: "vercel", name: "Vercel", lines: ["Vercel"], category: "tools", icon: "vercel",
        description: "Cloud platform for deploying web frontends.",
        used: ["Web deployment, debugging, and digital infrastructure"],
    },
    // Embedded & IoT
    {
        id: "embedded-iot", name: "Embedded & IoT", lines: ["Embedded", "& IoT"], category: "integrations", icon: "ai",
        description: "Hardware-software integration, sensor networks, and wireless communication.",
        used: ["V2V Connect hardware prototype (L&T TECHgium Top 200)", "Vertex Attendance NFC/IoT logging system"],
        projects: ["v2v-connect"],
    },
    {
        id: "etap", name: "Power Systems & ETAP", lines: ["Power", "Systems"], category: "integrations", icon: "webgl",
        description: "Electrical engineering analysis, power systems, and electric mobility.",
        used: ["EEE coursework at SREC and ETAP Fundamentals certification"],
    },
];
/** The view the chapter opens with: principal technologies across Surya's fields. */
export const OVERVIEW = ["python", "react", "typescript", "nodejs", "android", "ai-llm", "figma", "embedded-iot"];
/** The technology selected at first. */
export const INITIAL_TECHNOLOGY = "python";
export const technologyIndex = Object.fromEntries(TECHNOLOGIES.map((t, i) => [t.id, i]));
export const categoryById = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));
/** The technologies (as indices) a view brings to the main orbit. */
export function groupMembers(group) {
    if (group === "overview")
        return OVERVIEW.map((id) => technologyIndex[id]);
    return TECHNOLOGIES.flatMap((t, i) => (t.category === group ? [i] : []));
}
