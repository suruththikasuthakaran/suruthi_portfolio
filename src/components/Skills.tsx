import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["Java", "JavaScript", "TypeScript", "C++", "C#", ".NET", "PHP", "HTML5", "CSS3", "SQL"],
    color: "primary"
  },
  {
    title: "Backend Development",
    skills: ["Spring Boot", "REST APIs", "ASP.NET"],
    color: "secondary"
  },
  {
    title: "Frontend Development",
    skills: ["React.js", "Bootstrap", "Tailwind CSS", "Responsive Design"],
    color: "primary"
  },
  {
    title: "Databases",
    skills: ["MySQL", "MongoDB", "SQLite"],
    color: "secondary"
  },
  {
    title: "Tools & Technologies",
    skills: ["Git", "GitHub", "Postman", "VS Code", "Android Studio", "Apache NetBeans", "Visual Studio", "Eclipse", "Intellij IDEA"],
    color: "primary"
  },
  {
    title: "Design Tools",
    skills: ["Adobe Photoshop", "Illustrator", "Premiere Pro", "Figma"],
    color: "secondary"
  },
  {
    title: "Software Engineering Concepts",
    skills: ["Object-Oriented Programming (OOP)", "Data Structures & Algorithms", "SDLC"],
    color: "primary"
  }
];

const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } }
  };

  return (
    <section id="skills" className="py-20 md:py-32 bg-card/50">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          Technical <span className="text-gradient">Skills</span>
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((category, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card
                className="h-full border-primary/20 hover:border-primary transition-smooth"
              >
                <CardHeader>
                  <CardTitle className="text-xl">{category.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge
                        key={skillIndex}
                        variant="secondary"
                        className="bg-primary/10 hover:bg-primary hover:text-primary-foreground transition-smooth"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
