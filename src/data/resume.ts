/**
 * Single source of truth for everything résumé-shaped.
 *
 * The /resume page, the home page blocks and the JSON-LD all read from here,
 * so the site and the PDF cannot drift apart. Content is taken from
 * Harshit_Devia_Software_Engineer.pdf (Nov 2026) — do not add anything that is not in it.
 *
 * Employer work is described, not named: the company is referred to as a
 * product company in Bengaluru and product names are generic.
 */

export const profile = {
  name: "Harshit Devia",
  role: "Software Engineer · Full Stack (MERN)",
  title: "Software Engineer | Full Stack Developer (MERN) | Databricks Certified",
  location: "Bengaluru, India",
  tagline:
    "I build full-stack products: React and Flutter front-ends, and the Node.js, FastAPI and PostgreSQL services behind them.",
  email: "harshitdevia64@gmail.com",
  pdf: "/resume/harshit-devia-resume.pdf",

  /**
   * WhatsApp number in international format, digits only, no "+" and no spaces.
   * Example: "919876543210". Leave empty and the WhatsApp button does not render —
   * the digits never appear in the page source either way, only in the wa.me link.
   */
  whatsapp: "919664761322",

  /**
   * Path to a photo in /public, e.g. "/photo/harshit.jpg".
   * Leave empty and the About section renders without it.
   */
  photo: "",

  /** What the site says you are looking for. */
  seeking: "Open to freelance projects and full-time roles",
  links: [
    { label: "GitHub", href: "https://github.com/harshitdevia47" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/harshit-devia-a5083422b" },
  ],
};

export const summary = {
  lead: "Associate Software Engineer with 2.5+ years of experience building full-stack web and mobile applications with React, TypeScript, Node.js, Express.js, FastAPI and MongoDB.",
  body: "Day to day I build REST APIs in FastAPI and Express alongside React front-ends for AI products — multilingual systems, real-time dashboards, OCR pipelines and NLP models for translation and summarisation. Independently I built a multi-tenant quick-commerce SaaS (12 Node.js/TypeScript microservices, PostgreSQL, Redis and Flutter apps, in pilot with two shops) and WealthAI, a three-tier MERN + Python ML platform. MCA in Data Analytics (8.85 CGPA); Databricks certified.",
};

export const capabilities = [
  {
    id: "front-end",
    index: "01",
    title: "Build the interface",
    body: "Production React front-ends: component-driven architecture, hooks, protected routing, responsive layouts and reusable component libraries.",
    items: [
      "React 19 · Next.js · Vite",
      "TypeScript · React Router",
      "Tailwind · Material UI · CSS Modules",
      "GSAP · Framer Motion · Lenis",
    ],
  },
  {
    id: "full-stack",
    index: "02",
    title: "Wire up the stack",
    body: "Node.js, Express and FastAPI services, PostgreSQL, MongoDB and Redis, and the API layer in between — microservices, event-driven order flows, tenant isolation and tested, containerised deployment.",
    items: [
      "Node.js · Express · FastAPI",
      "PostgreSQL · Prisma · MongoDB · Redis",
      "REST · Socket.IO · JWT/OTP · Razorpay",
      "Docker · Nginx · Linux VPS · Vercel",
    ],
  },
  {
    id: "data",
    index: "03",
    title: "Handle the hard data",
    body: "The parts most front-end work avoids: trained classifiers, anomaly detection and Monte Carlo projection in a Flask service, plus OCR, NLP and retrieval pipelines wired into usable dashboards.",
    items: [
      "Python · Flask · scikit-learn",
      "pandas · NumPy · yfinance",
      "OCR · NLP integration",
      "Recharts · Streamlit",
    ],
  },
];

export const experience = [
  {
    company: "Product company, Bengaluru",
    role: "Associate Software Engineer (Front-End Developer, April 2024 — July 2026)",
    period: "April 2024 — Present",
    note: "Named on request. Five shipped applications, described as case studies on this site.",
    points: [
      "Built production React applications spanning AI document processing, meeting intelligence and multilingual translation.",
      "Build REST APIs in FastAPI (Python) and Express.js (Node.js) and integrate them end to end with React clients, through to containerised Docker deployment.",
      "Worked alongside backend teams on API contracts, and integrated OCR, NLP and retrieval services into usable interfaces.",
    ],
  },
];

export const education = [
  {
    school: "Jain University, Bangalore",
    award: "MCA in Data Analytics",
    period: "July 2024 — July 2026",
    note: "CGPA 8.85/10 · Data Mining & Warehousing · Big Data Analytics · AI/ML · Statistical Programming",
  },
  {
    school: "S.S.S.D.I.I.T Gurukul College, Junagadh",
    award: "BCA in Data Science",
    period: "March 2021 — March 2023",
    note: "GPA 7.19/10 · Data Structures · OOP · Computer Networks · Web Technologies",
  },
];

/**
 * `href` turns a claim into something a recruiter can verify. Leave it out and
 * the row renders as plain text, exactly as it does today.
 */
export const certifications: { label: string; href?: string }[] = [
  { label: "J-Spider MERN Stack Developer (Full Stack) — Certified" },
  { label: "Databricks Data Engineer Associate — Certified" },
  { label: "Streamlit (Udemy) — Certified" },
];

/**
 * Working languages. Backed by the trilingual gold-rate app, which ships 255
 * strings in all three, so this is evidence rather than a claim.
 */
export const languages = ["English", "Hindi", "Gujarati"];

export const resume = {
  facts: [
    { label: "Role", value: "Associate Software Engineer, Bengaluru — since July 2026; Front-End Developer before that" },
    { label: "Stack", value: "React, Next.js, TypeScript, Node.js, Express, FastAPI, PostgreSQL, MongoDB, Redis, Flutter, React Native" },
    { label: "Data", value: "Python, Flask, scikit-learn, SQL, OCR and NLP integration" },
    { label: "Education", value: "MCA in Data Analytics, Jain University — CGPA 8.85/10" },
    { label: "Languages", value: "English, Hindi, Gujarati" },
  ],
  skills: [
    {
      group: "Front-end",
      value: "React 19, Next.js, Flutter (Riverpod, go_router), React Native (Expo), React Navigation, Vite, TypeScript, JavaScript, HTML, CSS, Tailwind CSS, Material UI, Streamlit",
    },
    {
      group: "Motion & UI",
      value: "GSAP, Framer Motion, Lenis, Recharts, react-native-svg, CSS Modules, responsive and accessible UI",
    },
    {
      group: "Backend",
      value: "Node.js, Express, FastAPI, REST APIs, microservices, event-driven architecture, Socket.IO, Prisma, Zod, PostgreSQL, Redis Streams, MongoDB Atlas, Mongoose, SQL, JWT/OTP, bcrypt, payments (Razorpay, UPI), multi-tenant SaaS, Firebase (Firestore, Auth, security rules)",
    },
    {
      group: "ML & data",
      value: "Python, Flask, scikit-learn, pandas, NumPy, yfinance, OCR and NLP integration",
    },
    {
      group: "Tools & deploy",
      value: "Git, Docker, Docker Compose, Nginx, Let's Encrypt, Linux VPS, Vercel, Render, EAS Build, Zustand, AsyncStorage, ESLint, Vite, jsPDF, VS Code",
    },
    { group: "Testing", value: "Vitest, Supertest, Flutter widget and unit tests, TDD" },
    { group: "Also", value: "PHP, SCSS — earlier full-stack work" },
  ],
};

/** Nodes and links for the skill-map physics graph. */
export const skillGraph = {
  hubs: [
    { id: "front", label: "FRONT-END" },
    { id: "back", label: "BACKEND" },
    { id: "data", label: "DATA" },
  ],
  leaves: [
    { id: "react", label: "React", parent: "front" },
    { id: "next", label: "Next.js", parent: "front" },
    { id: "ts", label: "TypeScript", parent: "front" },
    { id: "motion", label: "GSAP · Motion", parent: "front" },
    { id: "rn", label: "React Native", parent: "front" },
    { id: "flutter", label: "Flutter", parent: "front" },
    { id: "node", label: "Node.js", parent: "back" },
    { id: "express", label: "Express", parent: "back" },
    { id: "mongo", label: "MongoDB", parent: "back" },
    { id: "postgres", label: "PostgreSQL", parent: "back" },
    { id: "redis", label: "Redis", parent: "back" },
    { id: "docker", label: "Docker", parent: "back" },
    { id: "firebase", label: "Firebase", parent: "back" },
    { id: "python", label: "Python", parent: "data" },
    { id: "flask", label: "Flask", parent: "data" },
    { id: "sklearn", label: "scikit-learn", parent: "data" },
    { id: "sql", label: "SQL", parent: "data" },
  ],
};
