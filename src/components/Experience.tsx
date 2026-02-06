import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, Layout } from "lucide-react";
import { motion } from "framer-motion";

const experiences = [
  {
    role: "Full Stack Developer Intern",
    period: "09/2025",
    description: "Completed a Full Stack Developer internship at Samual Ganam IT Center, where I trained in React.js, TypeScript, and Spring Boot. I learned how to develop frontend and backend features, test APIs using Postman, and manage code with GitHub.",
    icon: Briefcase
  },
  {
    role: "Freelance Graphic Designer & Fashion Editor",
    period: "2023 – Present",
    description: "Designed logos and branding materials for fashion and local businesses. Performed photo and video editing.",
    icon: Briefcase
  },
  {
    role: "Project Manager",
    period: "2024",
    description: "Led a team of four in developing a full event management system. Managed project planning, documentation, task allocation, and SDLC execution. Coordinated team collaboration and delivered a 20-minute project podcast.",
    icon: Layout
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          My <span className="text-gradient">Experience</span>
        </motion.h2>

        <div className="max-w-4xl mx-auto space-y-6">
          {experiences.map((exp, index) => {
            const Icon = exp.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card
                  className="border-primary/20 hover:border-primary transition-smooth hover:translate-x-2"
                >
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-xl mb-2">{exp.role}</CardTitle>
                        <CardDescription className="text-primary font-medium">{exp.period}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{exp.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
