import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Code2, Database, Globe, Smartphone, Coffee, ShoppingBag, Github, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Enterprise Management System",
    year: "2025",
    description: "Full-stack web application for managing companies and departments with secure JWT authentication and role-based access control. Features dynamic dashboard with real-time data views, complete CRUD operations with one-to-many relationships, and clean MVC architecture. All REST APIs tested with Postman for reliability.",
    technologies: ["React", "TypeScript", "Vite", "Java", "Spring Boot", "Spring Security", "JWT", "MySQL", "REST API", "MVC", "Postman"],
    icon: Database,
    links: [
      { label: "Frontend", url: "https://github.com/suruththikasuthakaran/Security_Practice.git" },
      { label: "Backend", url: "https://github.com/suruththikasuthakaran/Security_Practice_Backend.git" }
    ]
  },
  {
    title: "Gadget Management System",
    year: "2025",
    description: "Developed a full-stack gadget management system with CRUD operations. Built backend using ASP.NET and frontend with React.js. Integrated REST APIs for seamless frontend-backend communication.",
    technologies: ["ASP.NET", "React.js", "REST APIs"],
    icon: Coffee
  },
  {
    title: "WorkAlocal - Local Job Platform",
    year: "2025",
    description: "Developed a job portal connecting local employers and job seekers. Implemented job posting, search, application, and user management features. Designed and integrated MySQL database with Spring Boot backend.",
    technologies: ["Spring Boot", "React.js", "MySQL", "REST APIs"],
    icon: Globe
  },
  {
    title: "FitZone Fitness Center",
    year: "2024",
    description: "Built a gym management system for member registration, schedules, and training programs. Implemented authentication and secure database operations. Designed responsive and user-friendly UI.",
    technologies: ["PHP", "HTML", "CSS", "JavaScript", "MySQL"],
    icon: Database
  },
  {
    title: "LuxeVista Resort",
    year: "2024",
    description: "Developed an Android application for room bookings and service reservations. Implemented booking notifications and offline data storage.",
    technologies: ["Java", "Android Studio", "SQLite"],
    icon: Smartphone
  },
  {
    title: "Upcountry Warriors",
    year: "2024",
    description: "Created a C++ console application for managing player and team records. Implemented validation, error handling, and file-based persistence.",
    technologies: ["C++"],
    icon: Code2
  },
  {
    title: "The Paws Shop",
    year: "2024",
    description: "Developed an object-oriented Java application for inventory management. Implemented product CRUD operations and search functionality.",
    technologies: ["Java"],
    icon: ShoppingBag
  },
  {
    title: "Leave Management System (LMS)",
    year: "2025",
    description: "Full-stack web application handling employee leave request handling and approval workflows. Built backend using Spring Boot and frontend with React.js and TypeScript. Integrated RESTful APIs with Axios-based communication for interaction.",
    technologies: ["Spring Boot", "React.js", "TypeScript", "REST APIs", "MySQL", "Microsoft Azure"],
    icon: Database,
    links: [
      { label: "Frontend", url: "https://github.com/SGIC-BATCH-15/LMS-Front-End.git" },
      { label: "Backend", url: "https://github.com/SGIC-BATCH-15/LMS-Back-End.git" }
    ]
  }
];

const Projects = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="projects" className="py-20 md:py-32 bg-card/50">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          Featured <span className="text-gradient">Projects</span>
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div key={index} variants={itemVariants}>
                <Card
                  className="h-full border-primary/20 hover:border-primary transition-smooth hover:scale-105"
                >
                  <CardHeader>
                    <div className="flex items-start gap-4 mb-2">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-xl mb-1">{project.title}</CardTitle>
                        <CardDescription className="text-primary font-medium">{project.year}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <Badge
                          key={techIndex}
                          variant="secondary"
                          className="bg-primary/10 text-xs"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    {project.links && (
                      <div className="flex flex-wrap gap-2 pt-2">
                        {project.links.map((link, linkIndex) => (
                          <Button
                            key={linkIndex}
                            asChild
                            size="sm"
                            variant="outline"
                            className="text-xs"
                          >
                            <a href={link.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1">
                              <Github className="w-3 h-3" />
                              {link.label}
                            </a>
                          </Button>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex justify-center mt-12"
        >
          <Button
            asChild
            size="lg"
            className="glow-cyan transition-smooth hover:scale-105 group"
          >
            <a
              href="https://github.com/suruththikasuthakaran?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <Github className="w-5 h-5" />
              View All Projects on GitHub
              <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
