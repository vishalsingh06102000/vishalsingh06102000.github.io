import Project1 from "../../assets/Project1.png";
import Project2 from "../../assets/Project2.png";
import Project3 from "../../assets/Project3.png";
import Project4 from "../../assets/Project4.png";
import Project5 from "../../assets/Project5.png";
import Project6 from "../../assets/Project6.png";
import Project7 from "../../assets/Project7.png";
import Project8 from "../../assets/Project8.png";
import Project9 from "../../assets/Project9.png";
import Project10 from "../../assets/Project10.png";
import Project11 from "../../assets/Project11.png";
import Project12 from "../../assets/Project12.png";
import ProjectElev8 from "../../assets/ProjectElev8.png";
import ProjectStartupGoa from "../../assets/ProjectStartupGoa.png";
import ProjectRentGoa from "../../assets/ProjectRentGoa.png";

/* Flagship production platforms — handled end-to-end */
export const featured_projects = [
  {
    id: "elev8",
    image: ProjectElev8,
    title: "Elev8 Performance",
    kicker: "All-in-one coaching platform",
    url: "https://www.elev8performance.asia/",
    description:
      "A full coaching SaaS where trainers build branded studios, sell workout programs and products, book paid sessions with Google Calendar sync, message clients, and collect payments — one dashboard, zero commissions. Handled the entire product end-to-end: architecture, frontend, backend, payments, and deployment.",
    role: "Sole developer — end to end",
    techstack: ["Next.js", "React", "Node.js", "PostgreSQL", "Prisma", "AWS", "Tailwind CSS"],
    highlights: ["Branded studio builder", "Workout program engine", "Payments & subscriptions", "In-app messaging"],
  },
  {
    id: "startupgoa",
    image: ProjectStartupGoa,
    title: "Startup Goa",
    kicker: "Goa's startup ecosystem platform",
    url: "https://startupgoa.com",
    description:
      "The definitive gateway to Goa's startup ecosystem — startup listings and claims, event submissions, service-provider discovery, lead generation, government schemes, OTP auth, and a full admin moderation dashboard. Handled completely: Next.js 15 frontend, Fastify API, Prisma/PostgreSQL schema, email flows, analytics, and VPS deployment.",
    role: "Sole developer — end to end",
    techstack: ["Next.js 15", "React 19", "Fastify", "PostgreSQL", "Prisma", "Tailwind CSS 4", "TypeScript"],
    highlights: ["Startup & event listings", "Claim + review workflows", "Admin dashboard", "OTP login & emails"],
  },
  {
    id: "rentgoa",
    image: ProjectRentGoa,
    title: "RentGoa (Reale)",
    kicker: "Premium rental discovery for Goa",
    url: "https://www.rentgoa.in",
    description:
      "A real-estate rental platform with verified listings, owner onboarding, listing packages and boosts, Razorpay billing, trust scoring, leads and conversations, plus a deep admin console. Handled completely — including Redis + BullMQ background workers, Cloudflare R2 media pipeline, and a low-memory VPS deployment with PM2 + Nginx.",
    role: "Sole developer — end to end",
    techstack: ["Next.js 14", "PostgreSQL", "Redis", "BullMQ", "Cloudflare R2", "Razorpay", "Nginx"],
    highlights: ["Verified listings & trust scores", "Owner billing & boosts", "Redis/BullMQ workers", "R2 media delivery"],
  },
];

export const categories = ["All", "Full Stack", "React", "MERN", "Frontend"];

export const projects_list = [
  {
    id: 0,
    image: ProjectElev8,
    title: "Elev8 Performance",
    category: "Full Stack",
    techstack: ["Next.js", "Node.js", "PostgreSQL", "AWS"],
    demo: "https://www.elev8performance.asia/",
  },
  {
    id: 13,
    image: ProjectStartupGoa,
    title: "Startup Goa",
    category: "Full Stack",
    techstack: ["Next.js 15", "Fastify", "Prisma", "PostgreSQL"],
    demo: "https://startupgoa.com",
  },
  {
    id: 14,
    image: ProjectRentGoa,
    title: "RentGoa (Reale)",
    category: "Full Stack",
    techstack: ["Next.js 14", "Redis", "BullMQ", "Cloudflare R2"],
    demo: "https://www.rentgoa.in",
  },
  {
    id: 1,
    image: Project1,
    title: "Chat App",
    category: "React",
    techstack: ["React", "Socket.io", "JavaScript", "CSS"],
    github: "https://github.com/Vishalsingh061/Chat-App",
    demo: "https://chatappprojectvishalsingh.netlify.app/",
  },
  {
    id: 2,
    image: Project2,
    title: "Netflix Clone",
    category: "React",
    techstack: ["React", "TMDB API", "CSS"],
    github: "https://github.com/Vishalsingh061/React-App-of-Netflix-Clone",
    demo: "https://netflixcloneprojectbyvishalsingh.netlify.app/",
  },
  {
    id: 3,
    image: Project3,
    title: "Ecommerce Website",
    category: "React",
    techstack: ["React", "SASS", "Material UI"],
    github: "https://github.com/Vishalsingh061/ecommerce-website",
    demo: "https://ecommercesitebyvishalsingh.netlify.app/",
  },
  {
    id: 4,
    image: Project4,
    title: "Social Media App",
    category: "MERN",
    techstack: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/Vishalsingh061/social-media-project",
    demo: "https://socialmediappproject.netlify.app/",
  },
  {
    id: 5,
    image: Project5,
    title: "Restaurant Website",
    category: "Frontend",
    techstack: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/Vishalsingh061/Responsive-Restaurant-Website-Using-Html-Css",
    demo: "https://restaurantwebsiteresponsive.netlify.app/",
  },
  {
    id: 6,
    image: Project6,
    title: "Travel Website",
    category: "Frontend",
    techstack: ["HTML", "CSS"],
    github: "https://github.com/Vishalsingh061/Responsive-Travel-Website-Using-Float",
    demo: "https://travelwebsiteusingfloat.netlify.app/",
  },
  {
    id: 7,
    image: Project7,
    title: "My Portfolio",
    category: "React",
    techstack: ["React", "JavaScript", "CSS"],
    github: "https://github.com/Vishalsingh061/My-PortFolio",
    demo: "https://portfolioofvishal.netlify.app/",
  },
  {
    id: 8,
    image: Project8,
    title: "Employee Management",
    category: "React",
    techstack: ["React", "Redux", "Tailwind CSS"],
    github: "https://github.com/Vishalsingh061/Employee-Management-System",
    demo: "https://employee-management-system-project.netlify.app/",
  },
  {
    id: 9,
    image: Project9,
    title: "MERN Task Manager",
    category: "MERN",
    techstack: ["React", "Redux Toolkit", "Node.js", "MongoDB"],
    github: "https://github.com/Vishalsingh061/task-mern-backend",
    demo: "https://task-mern-frontend-vert.vercel.app/login",
  },
  {
    id: 10,
    image: Project10,
    title: "Connectify Social",
    category: "MERN",
    techstack: ["React", "Redux Toolkit", "Express", "MongoDB"],
    github: "https://github.com/Vishalsingh061/Mern-Connectify-Social-Media-Project",
    demo: "https://mern-connectify-social-media-project.vercel.app/login",
  },
  {
    id: 11,
    image: Project11,
    title: "Animated Education Site",
    category: "Frontend",
    techstack: ["React", "CSS", "JavaScript"],
    github: "https://github.com/Vishalsingh061/Animated-Education-Website",
    demo: "https://vishaleduhub.netlify.app/",
  },
  {
    id: 12,
    image: Project12,
    title: "MERN Ecommerce",
    category: "MERN",
    techstack: ["React", "Redux Toolkit", "Node.js", "MongoDB"],
    github: "https://github.com/Vishalsingh061/mern-Commerce-frontend-code",
    demo: "https://mern-commerce-frontend-code.vercel.app/",
  },
];
