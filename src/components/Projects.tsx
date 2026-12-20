import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Code2,
  Database,
  Globe,
  Smartphone,
  Laptop,
  ShoppingBag,
  Github,
  ExternalLink,
  ShieldAlert,
} from "lucide-react";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import {
  projects,
  pendingProjects,
  projectCategories,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/projects";

const getProjectIcon = (icon: ProjectItem["icon"]) => {
  switch (icon) {
    case "database":
      return Database;
    case "laptop":
      return Laptop;
    case "globe":
      return Globe;
    case "smartphone":
      return Smartphone;
    case "shopping":
      return ShoppingBag;
    default:
      return Code2;
  }
};

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  const filteredPending =
    activeCategory === "All"
      ? pendingProjects
      : pendingProjects.filter((project) => project.suggestedCategory === activeCategory);

  return (
    <section id="projects" className="py-20 md:py-32 bg-card/50 overflow-x-hidden">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-6"
        >
          Featured <span className="text-gradient">Projects</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-muted-foreground max-w-2xl mx-auto mb-10"
        >
          Software engineering projects across full-stack web, API, mobile, and desktop development. Confidential government and employer-owned details are excluded.
        </motion.p>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap justify-center gap-2 mb-12"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {projectCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <Button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                variant={isActive ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveCategory(category)}
                className={
                  isActive
                    ? "glow-cyan"
                    : "border-primary/20 hover:border-primary hover:bg-primary/10"
                }
              >
                {category}
              </Button>
            );
          })}
        </div>

        {/* Verified Existing Projects */}
        {filteredProjects.length > 0 && (
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => {
              const Icon = getProjectIcon(project.icon);
              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                >
                  <Card className="h-full border-primary/20 hover:border-primary transition-smooth md:hover:scale-[1.02] flex flex-col">
                    <CardHeader>
                      <div className="flex items-start gap-4 mb-2">
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center flex-shrink-0">
                          <Icon className="w-6 h-6 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <CardTitle className="text-xl mb-1">{project.title}</CardTitle>
                          <div className="flex flex-wrap items-center gap-2">
                            <CardDescription className="text-primary font-medium">
                              {project.year}
                            </CardDescription>
                            <Badge variant="outline" className="text-[11px] border-primary/30">
                              {project.category}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4 flex-1 flex flex-col justify-between">
                      <div className="space-y-4">
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {project.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <Badge
                              key={tech}
                              variant="secondary"
                              className="bg-primary/10 text-xs"
                            >
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      {project.links && (
                        <div className="flex flex-wrap gap-2 pt-2">
                          {project.links.map((link) => (
                            <Button
                              key={link.url}
                              asChild
                              size="sm"
                              variant="outline"
                              className="text-xs border-primary/20 hover:border-primary"
                            >
                              <a
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1"
                              >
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
          </div>
        )}

        {/* Additional Technical CV Projects (Pending Verification & Confidentiality Review) */}
        {filteredPending.length > 0 && (
          <div className="max-w-6xl mx-auto mt-14">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <h3 className="text-2xl font-semibold">
                Additional <span className="text-gradient">Projects</span>
              </h3>
              <Badge variant="secondary" className="bg-secondary/15 text-secondary border border-secondary/30 text-xs">
                Details Pending CV &amp; Privacy Review
              </Badge>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredPending.map((item) => (
                <Card
                  key={item.id}
                  className="border-dashed border-primary/25 bg-card/60"
                >
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-base">{item.title}</CardTitle>
                      {item.statusLabel === "Confidentiality Review" && (
                        <ShieldAlert className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" aria-label="Confidentiality review pending" />
                      )}
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      <Badge variant="outline" className="text-[11px] border-primary/30">
                        {item.suggestedCategory}
                      </Badge>
                      <Badge variant="secondary" className="text-[11px] bg-secondary/15 text-secondary">
                        {item.statusLabel}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {item.note}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center mt-12"
        >
          <Button
            asChild
            size="lg"
            className="glow-cyan transition-smooth hover:scale-105 group"
          >
            <a
              href={profile.links.githubRepos}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <Github className="w-5 h-5" />
              View All Public Projects on GitHub
              <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
