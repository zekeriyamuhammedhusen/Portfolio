export const portfolioMeta = {
  name: 'Zekeriya Muhammedhusen',
  location: 'Addis Ababa, Ethiopia',
  email: 'zakm01163@gmail.com',
  phone: '+251964020334',
  github: 'https://github.com/zekeriyamuhammedhusen',
  linkedin: 'https://www.linkedin.com/in/zekeriyam/',
  facebook: 'https://web.facebook.com/zakariya.m.husen',
  instagram: 'https://www.instagram.com/zakiman_mu/',
  summary:
    "I'm a Computer Science graduate and MERN stack developer focused on building responsive web applications, RESTful APIs, and MongoDB-backed features with React, Node.js, and Express.",
  education: "Bachelor's degree in Computer Science, Wollo University",
};

export const socialLinks = [
  { name: 'GitHub', short: 'GH', href: portfolioMeta.github },
  { name: 'LinkedIn', short: 'IN', href: portfolioMeta.linkedin },
  { name: 'Facebook', short: 'FB', href: portfolioMeta.facebook },
  { name: 'Instagram', short: 'IG', href: portfolioMeta.instagram },
];


export const LIVE_LINK_PLACEHOLDERS = [
  "https://stock-frontend-6up1.onrender.com",
  "https://crud-frontend-l7bz.onrender.com/",
  "https://abugida-frontend-i304.onrender.com",
  "https://zekeriyamuhammedhusen.github.io/Netflix-clone/",
  "https://egc.zakdev.me",
  "https://codveda-fullstack-internship-zak.vercel.app"
];

export const featuredProjects = [
{
title: "Stock Management System",
type: "MERN Stack Application",

summary:
"A MERN inventory management system featuring JWT authentication and role-based access control.",

stack: [
"MongoDB",
"Express",
"React",
"Node.js",
"JWT"
],

github: "https://github.com/zekeriyamuhammedhusen",
demo: LIVE_LINK_PLACEHOLDERS[0]
},

{
title: "Full-Stack CRUD Application",
type: "Web Application",

summary:
"A responsive CRUD application for managing records with React, Express, and MongoDB.",

stack: [
"React",
"Node.js",
"Express",
"MongoDB"
],

github: "https://github.com/zekeriyamuhammedhusen",
demo: LIVE_LINK_PLACEHOLDERS[1]
},

{
title: "Abugida E-Learning Platform",
type: "Learning Management System",

summary:
"A full-stack e-learning platform with user authentication, course management, student progress tracking, and messaging.",

stack: [
"React",
"Tailwind CSS",
"Node.js",
"Express",
"MongoDB",
"JWT"
],

github: "https://github.com/zekeriyamuhammedhusen",
demo: LIVE_LINK_PLACEHOLDERS[2]
},
{
title: "Netflix Clone",
type: "Web Application",

summary:
"A responsive movie-browsing application built with React and the OMDb API.",
stack: [
"React",
"CSS",
"OMDb API"
],

github: "https://github.com/zekeriyamuhammedhusen/Netflix-clone",
demo: LIVE_LINK_PLACEHOLDERS[3]
},
{
title: "Egeree Construction Management System",
type: "Construction Management System",

summary:
"A role-based construction management platform for tracking project sites, assets, workforce payments, equipment hours, expenses, and approvals. Supports English and Afaan Oromo.",

stack: [
"React",
"Vite",
"Tailwind CSS",
"Node.js",
"Express",
"MongoDB",
"JWT"
],

github: "https://github.com/zekeriyamuhammedhusen/Egeree-construction",
demo: LIVE_LINK_PLACEHOLDERS[4],
},
{
title: "Real-Time Product Management System",
type: "MERN Product Management Application",

summary:
"A full-stack product management app with role-based access, JWT authentication via HTTP-only cookies, and real-time updates using Socket.IO.",

stack: [
"React",
"Vite",
"Node.js",
"Express",
"MongoDB Atlas",
"Mongoose",
"Socket.IO",
"JWT",
"bcrypt"
],

demo: LIVE_LINK_PLACEHOLDERS[5]
},

];

export const skills = {

  Frontend: [
    "React.js",
    "Next.js",
    "JavaScript",
    "HTML",
    "CSS",
    "Tailwind CSS",
    "Bootstrap"
  ],

  Backend: [
    "Node.js",
    "Express.js",
    "NestJS",
    "PHP",
    "REST APIs",
    "API Integration"
  ],

  Databases: [
    "MongoDB",
    "PostgreSQL",
    "Mongoose",
    "SQL & NoSQL"
  ],

  Tools: [
    "Git",
    "GitHub",
    "Postman",
    "VS Code"
  ],

  Concepts: [
    "Authentication",
    "JWT",
    "CRUD Operations",
    "Responsive Design"
  ]

};

export const focusPanels = [
  {
    title: 'Full-stack development',
    value: 'MERN applications',
    note: 'Developing database-driven web applications with MongoDB, Express, React, and Node.js.',
  },
  {
    title: 'Backend development',
    value: 'APIs & data models',
    note: 'Building REST APIs, implementing authentication, and modeling data with Mongoose.',
  },
  {
    title: 'Frontend development',
    value: 'Responsive interfaces',
    note: 'Designing clear, responsive React interfaces for desktop and mobile screens.',
  },
];


