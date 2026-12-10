export type Project = {
  id: string;
  name: string;
  description: string;
  stack: string[];
  github?: string; // add your repo URL
  demo?: string; // add your live URL
};

export const projects: Project[] = [
  {
    id: "partner-portal",
    name: "Food Restaurant Partner Portal",
    description:
      "A partner portal for food restaurants, built as a React front end that talks to REST APIs through Axios, with Redux for state.",
    stack: ["React", "Redux", "Axios", "REST API"],
  },
  {
    id: "task-manager",
    name: "Task Manager App",
    description:
      "A full stack task manager. Front end: React, Redux and Recharts. Back end: Node, Express and MongoDB, with JWT and Bcrypt for auth, Socket.IO and Cloudinary.",
    stack: ["React", "Redux", "Recharts", "Node.js", "Express", "MongoDB", "JWT", "Bcrypt", "Socket.IO", "Cloudinary"],
  },
  {
    id: "lms-api",
    name: "LMS API",
    description:
      "A learning management system API built with Node and Express, using MongoDB for data, JWT and Bcrypt for auth, and Multer for file uploads.",
    stack: ["Node.js", "Express", "JWT", "Bcrypt", "MongoDB", "Multer"],
  },
  {
    id: "ai-problem-mentor",
    name: "AI Problem Mentor",
    description:
      "An AI-powered problem mentor: a React front end with Axios, and a Node and Express back end with JWT, Bcrypt, MongoDB and the Groq API.",
    stack: ["React", "Axios", "Node.js", "Express", "JWT", "Bcrypt", "Groq", "MongoDB"],
  },
];
