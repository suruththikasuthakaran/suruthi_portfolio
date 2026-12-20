export type ProjectCategory =
  | "All"
  | "Full-Stack"
  | "Web & API"
  | "AI / ML"
  | "Mobile & Desktop"
  | "Academic";

export type ProjectClassification =
  | "Final-Year Project"
  | "Academic Project"
  | "SaaS · Ongoing"
  | "Web API"
  | "Desktop App";

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  category: Exclude<ProjectCategory, "All">;
  isAcademic?: boolean;
  classification?: ProjectClassification;
  description: string;
  highlights?: string[];
  technologies: string[];
  icon: "database" | "laptop" | "globe" | "smartphone" | "code" | "shopping" | "brain" | "server" | "layout";
  links?: ProjectLink[];
}

export interface StagedEmployerProject {
  id: string;
  title: string;
  organization: string;
  summary: string[];
  disclosureApproved: false;
}

// Verified public projects, ordered newest-first.
export const projects: ProjectItem[] = [
  {
    id: "driversafeai",
    title: "DriverSafeAI",
    year: "2026",
    category: "AI / ML",
    isAcademic: true,
    classification: "Final-Year Project",
    description:
      "AI-based Driver Safety Detection System — an intelligent web-based driver monitoring and road-safety platform that tracks driver behaviour in real time using camera input.",
    highlights: [
      "Drowsiness, distraction, phone use and smoking detection.",
      "Emotion analysis, head-pose estimation and accident detection.",
      "Safe, Warning and Danger risk levels with alerts.",
      "Face recognition login and driver identification.",
      "Role-based dashboards for Administrator, Fleet Manager and Driver.",
      "Session, alert and risk history.",
      "myDriverAssist — RAG-based AI road-safety assistant.",
      "Driving guidelines, road signs and practice tests.",
    ],
    technologies: ["Python", "Flask", "OpenCV", "MediaPipe", "YOLO", "TensorFlow/Keras", "MySQL", "HTML", "CSS", "Bootstrap", "JavaScript"],
    icon: "brain",
  },
  {
    id: "soil-grain-ai",
    title: "Soil Grain AI",
    year: "2026",
    category: "AI / ML",
    isAcademic: true,
    classification: "Academic Project",
    description:
      "Computational Intelligence Coursework — a web application that predicts soil particle size distribution from soil surface photographs using machine learning and deep learning (built for the Kaggle Soil Grain Size from Photos competition).",
    highlights: [
      "Image preprocessing, RGB conversion, resizing and normalization.",
      "Compared Custom CNN, EfficientNetB0, Random Forest and KNN.",
      "Evaluated models using MAE, RMSE and R².",
      "Custom CNN provided the most consistent predictions.",
      "Displays predicted cumulative particle size percentages using tables and grain-size curves.",
    ],
    technologies: ["Python", "TensorFlow", "Scikit-learn", "Flask", "React", "Tailwind CSS", "OpenCV", "SQLite"],
    icon: "brain",
  },
  {
    id: "fashion-ecommerce",
    title: "Fashion E-Commerce Website",
    year: "2026 – Present",
    category: "Full-Stack",
    classification: "SaaS · Ongoing",
    description: "A fashion e-commerce website developed as a SaaS product.",
    technologies: [],
    icon: "shopping",
  },
  {
    id: "cozycomfort-api",
    title: "CozyComfort API",
    year: "2026",
    category: "Web & API",
    classification: "Web API",
    description:
      "RESTful Web API for managing blanket orders between manufacturers, distributors and sellers.",
    highlights: [
      "Role-specific controllers and API endpoints.",
      "Order processing and stock management.",
      "Layered architecture using Controllers, Services, Interfaces and Models.",
      "Dependency injection.",
      "Database migrations and seed data.",
      "Swagger API documentation.",
    ],
    technologies: ["ASP.NET Core", ".NET 8", "C#", "Entity Framework Core", "SQL Server", "REST APIs", "Swagger"],
    icon: "server",
    links: [
      { label: "GitHub", url: "https://github.com/suruththikasuthakaran/CozyComfort.API" },
    ],
  },
  {
    id: "kickblast-judo",
    title: "KickBlast Judo",
    year: "2026",
    category: "Mobile & Desktop",
    classification: "Desktop App",
    description: "Desktop Training Fee Management System.",
    highlights: [
      "Athlete registration and monthly training fee calculations.",
      "Beginner, Intermediate and Elite training plans.",
      "Competition and private coaching fee calculations.",
      "Competition eligibility and weight category checks.",
      "Input validation and dashboard summary.",
      "Local database storage.",
    ],
    technologies: ["C#", ".NET", "Windows Forms", "SQLite", "Visual Studio", "Git"],
    icon: "laptop",
    links: [
      { label: "GitHub", url: "https://github.com/suruththikasuthakaran/KickBlastJudo" },
    ],
  },
  {
    id: "leave-management-system",
    title: "Leave Management System (LMS)",
    year: "2025",
    category: "Full-Stack",
    description:
      "Full-stack web application handling employee leave request handling and approval workflows. Built backend using Spring Boot and frontend with React.js and TypeScript. Integrated RESTful APIs with Axios-based communication for interaction.",
    technologies: ["Spring Boot", "React.js", "TypeScript", "REST APIs", "MySQL", "Microsoft Azure"],
    icon: "database",
    links: [
      { label: "Frontend", url: "https://github.com/SGIC-BATCH-15/LMS-Front-End" },
      { label: "Backend", url: "https://github.com/SGIC-BATCH-15/LMS-Back-End" },
    ],
  },
  {
    id: "enterprise-management-system",
    title: "Enterprise Management System",
    year: "2025",
    category: "Full-Stack",
    description:
      "Full-stack web application for managing companies and departments with secure JWT authentication and role-based access control. Features dynamic dashboard with real-time data views, complete CRUD operations with one-to-many relationships, and clean MVC architecture. All REST APIs tested with Postman for reliability.",
    technologies: ["React", "TypeScript", "Vite", "Java", "Spring Boot", "Spring Security", "JWT", "MySQL", "REST API", "MVC", "Postman"],
    icon: "database",
    links: [
      { label: "Frontend", url: "https://github.com/suruththikasuthakaran/Security_Practice" },
      { label: "Backend", url: "https://github.com/suruththikasuthakaran/Security_Practice_Backend" },
    ],
  },
  {
    id: "gadget-management-system",
    title: "Gadget Management System",
    year: "2025",
    category: "Full-Stack",
    description:
      "Developed a full-stack gadget management system with CRUD operations. Built backend using ASP.NET and frontend with React.js. Integrated REST APIs for seamless frontend-backend communication.",
    technologies: ["ASP.NET", "React.js", "REST APIs"],
    icon: "laptop",
  },
  {
    id: "workalocal",
    title: "WorkAlocal - Local Job Platform",
    year: "2025",
    category: "Full-Stack",
    description:
      "Developed a job portal connecting local employers and job seekers. Implemented job posting, search, application, and user management features. Designed and integrated MySQL database with Spring Boot backend.",
    technologies: ["Spring Boot", "React.js", "MySQL", "REST APIs"],
    icon: "globe",
  },
  {
    id: "event-management-system",
    title: "Event Management System (Project Manager)",
    year: "2024",
    category: "Academic",
    isAcademic: true,
    classification: "Academic Project",
    description:
      "Led a team of four in developing a full event management system. Managed project planning, documentation, task allocation, and SDLC execution. Coordinated team collaboration and delivered a 20-minute project podcast.",
    technologies: ["Project Management", "SDLC", "Documentation"],
    icon: "layout",
  },
  {
    id: "fitzone-fitness-center",
    title: "FitZone Fitness Center",
    year: "2024",
    category: "Web & API",
    description:
      "Built a gym management system for member registration, schedules, and training programs. Implemented authentication and secure database operations. Designed responsive and user-friendly UI.",
    technologies: ["PHP", "HTML", "CSS", "JavaScript", "MySQL"],
    icon: "database",
    links: [
      { label: "GitHub", url: "https://github.com/suruththikasuthakaran/Fitzone-Fitness-Management-System" },
    ],
  },
  {
    id: "luxevista-resort",
    title: "LuxeVista Resort",
    year: "2024",
    category: "Mobile & Desktop",
    description:
      "Developed an Android application for room bookings and service reservations. Implemented booking notifications and offline data storage.",
    technologies: ["Java", "Android Studio", "SQLite"],
    icon: "smartphone",
    links: [
      { label: "GitHub", url: "https://github.com/suruththikasuthakaran/Luxe_vista" },
    ],
  },
  {
    id: "upcountry-warriors",
    title: "Upcountry Warriors",
    year: "2024",
    category: "Mobile & Desktop",
    description:
      "Created a C++ console application for managing player and team records. Implemented validation, error handling, and file-based persistence.",
    technologies: ["C++"],
    icon: "code",
  },
  {
    id: "the-paws-shop",
    title: "The Paws Shop",
    year: "2024",
    category: "Mobile & Desktop",
    description:
      "Developed an object-oriented Java application for inventory management. Implemented product CRUD operations and search functionality.",
    technologies: ["Java"],
    icon: "shopping",
  },
];

// Employer / government projects worked on during the Loncey Tech internship.
// Intentionally NOT rendered publicly until disclosure approval is confirmed.
export const stagedEmployerProjects: StagedEmployerProject[] = [
  {
    id: "jaffna-public-library",
    title: "Jaffna Public Library Facilities Management System",
    organization: "Loncey Tech",
    summary: [
      "Participated in the project.",
      "Visited the library to train staff on system workflows and usage.",
    ],
    disclosureApproved: false,
  },
  {
    id: "perfect-system",
    title: "Perfect System — Sri Lanka Local Authority Score System",
    organization: "Loncey Tech",
    summary: [
      "Worked on the project for three months.",
      "Responsibilities included Project Management, Business Analysis, requirement gathering, team coordination and QA testing.",
    ],
    disclosureApproved: false,
  },
  {
    id: "beneficiary-management-system",
    title: "Beneficiary Management System (BMS)",
    organization: "Loncey Tech",
    summary: [
      "Participated in this government medical record system project.",
    ],
    disclosureApproved: false,
  },
];

export const projectCategories: ProjectCategory[] = [
  "All",
  "Full-Stack",
  "Web & API",
  "AI / ML",
  "Mobile & Desktop",
  "Academic",
];
