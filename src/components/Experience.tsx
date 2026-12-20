import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Layout, Palette, GraduationCap, HeartHandshake } from "lucide-react";
import { motion } from "framer-motion";
import { experiences, volunteering, type ExperienceType } from "@/data/experience";

const getExperienceIcon = (type: ExperienceType) => {
  switch (type) {
    case "Employment":
    case "Part-Time":
    case "Freelance":
      return Palette;
    case "Self-Employed":
      return GraduationCap;
    case "Academic / Leadership":
      return Layout;
    default:
      return Briefcase;
  }
};

const Experience = () => {
  return (
    <section id="experience" className="py-20 md:py-32 overflow-x-hidden">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-6"
        >
          My <span className="text-gradient">Experience</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-muted-foreground max-w-2xl mx-auto mb-14"
        >
          Employment, internships, freelance work, self-employed teaching, and leadership — ordered most recent first.
        </motion.p>

        <div className="max-w-4xl mx-auto space-y-6">
          {experiences.map((exp, index) => {
            const Icon = getExperienceIcon(exp.type);
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: Math.min(index * 0.1, 0.4) }}
              >
                <Card className="border-primary/20 hover:border-primary transition-smooth md:hover:translate-x-2">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                          <CardTitle className="text-xl">{exp.role}</CardTitle>
                          <Badge
                            variant="secondary"
                            className="bg-primary/10 text-primary text-xs font-medium"
                          >
                            {exp.type}
                          </Badge>
                        </div>
                        {(exp.organization || exp.industry) && (
                          <p className="text-sm font-medium text-foreground/90 mb-1">
                            {exp.organization}
                            {exp.organization && exp.industry ? " · " : ""}
                            <span className="text-muted-foreground font-normal">{exp.industry}</span>
                          </p>
                        )}
                        <CardDescription className="text-primary font-medium">
                          {exp.period}
                          {exp.location ? ` · ${exp.location}` : ""}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  {(exp.description || exp.responsibilities || exp.note) && (
                    <CardContent className="space-y-3">
                      {exp.description && (
                        <p className="text-muted-foreground leading-relaxed">{exp.description}</p>
                      )}
                      {exp.responsibilities && (
                        <ul className="list-disc list-inside space-y-1.5 text-muted-foreground leading-relaxed">
                          {exp.responsibilities.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      )}
                      {exp.note && (
                        <p className="text-xs italic text-muted-foreground/80">{exp.note}</p>
                      )}
                    </CardContent>
                  )}
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Volunteering Subsection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto mt-16"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-8">
            Community <span className="text-gradient">Volunteering</span>
          </h3>
          <div className="grid sm:grid-cols-2 gap-6">
            {volunteering.map((vol) => (
              <Card key={vol.id} className="border-secondary/20 hover:border-secondary transition-smooth">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                      <HeartHandshake className="w-5 h-5 text-secondary" />
                    </div>
                    <CardTitle className="text-lg">{vol.organization}</CardTitle>
                  </div>
                </CardHeader>
                {vol.note && (
                  <CardContent className="pt-0">
                    <p className="text-xs italic text-muted-foreground/80">{vol.note}</p>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
