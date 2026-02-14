import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Award, Target } from "lucide-react";
import { motion } from "framer-motion";

// Language proficiency bar with water wave animation
const LanguageBar = ({ language, level }: { language: string; level: number }) => {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium">{language}</span>
        <span className="text-xs text-muted-foreground">{level}%</span>
      </div>
      <div className="h-3 bg-muted rounded-full overflow-hidden relative">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="h-full relative rounded-full overflow-hidden"
          style={{
            background: 'linear-gradient(90deg, hsl(189 100% 56%), hsl(270 70% 65%))',
          }}
        >
          <div
            className="absolute inset-0 animate-wave-flow"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
              backgroundSize: '200% 100%',
            }}
          />
        </motion.div>
      </div>
    </div>
  );
};

const About = () => {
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
    <section id="about" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          About <span className="text-gradient">Me</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto mb-16"
        >
          <Card className="border-primary/20 hover:border-primary transition-smooth">
            <CardContent className="pt-6">
              <h3 className="text-2xl font-semibold mb-4 text-gradient">My Story & Journey</h3>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  My journey into software engineering began with curiosity and evolved into a passion for creating
                  innovative solutions. As a Software Engineering undergraduate at ICBT Campus, affiliated with
                  Cardiff Metropolitan University, I've transformed from a curious learner into a skilled full-stack developer.
                </p>
                <p>
                  Starting with foundational languages like Java and C++, I quickly discovered my love for building
                  comprehensive applications that solve real-world problems. My academic path through the HND in
                  Software Engineering and now pursuing BSc (Hons) has been marked by hands-on projects ranging from
                  mobile apps to enterprise-level web applications.
                </p>
                <p>
                  What drives me is the challenge of learning new technologies and the satisfaction of seeing
                  my code come to life. From my internship at Samual Ganam IT Center to freelancing as a graphic
                  designer, I've learned that great software is built at the intersection of technical excellence
                  and user-centered design. I'm constantly exploring modern frameworks, best practices, and industry
                  trends to stay ahead in this ever-evolving field.
                </p>
                <p>
                  Today, I specialize in full-stack development with expertise in React, Spring Boot, and modern
                  web technologies. My goal is to contribute to projects that make a difference while continuing
                  to grow as a software engineer in the dynamic IT industry.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8"
        >
          <motion.div variants={itemVariants}>
            <Card className="h-full border-primary/20 hover:border-primary transition-smooth hover:scale-105">
              <CardContent className="pt-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Education</h3>
                <div className="space-y-2 text-muted-foreground">
                  <p className="font-medium">BSc (Hons) in Computing and Software Engineering</p>
                  <p className="text-sm">ICBT Campus - Cardiff Metropolitan University</p>
                  <p className="text-sm">(12/2025 – Present)</p>
                  <p className="font-medium mt-4">Higher National Diploma (HND) in Software Engineering</p>
                  <p className="text-sm">ICBT Campus - Cardiff Metropolitan University</p>
                  <p className="text-sm">(01/2024 – 08/2025)</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="h-full border-secondary/20 hover:border-secondary transition-smooth hover:scale-105">
              <CardContent className="pt-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <Award className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold">Soft Skills</h3>
                <ul className="space-y-2 text-muted-foreground text-sm">
                  <li>• Communication</li>
                  <li>• Leadership</li>
                  <li>• Team Collaboration</li>
                  <li>• Problem-Solving</li>
                  <li>• Fast Learning</li>
                </ul>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="h-full border-primary/20 hover:border-primary transition-smooth hover:scale-105">
              <CardContent className="pt-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Experience</h3>
                <div className="space-y-2 text-muted-foreground">
                  <p className="font-medium">Full Stack Developer Intern</p>
                  <p className="text-sm">Samual Ganam IT Center (09/2025)</p>
                  <p className="font-medium mt-4">Freelance Graphic Designer</p>
                  <p className="text-sm">2023 – Present</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-6xl mx-auto mt-8"
        >
          <motion.div variants={itemVariants}>
            <Card className="border-secondary/20 hover:border-secondary transition-smooth hover:scale-105">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-secondary">
                      <path d="M5 4h1a3 3 0 0 1 3 3 3 3 0 0 1 3-3h1"></path>
                      <path d="M13 20h-1a3 3 0 0 1-3-3 3 3 0 0 1-3 3H5"></path>
                      <path d="M5 16H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1"></path>
                      <path d="M13 8h7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-7"></path>
                      <path d="M9 7v10"></path>
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold">Languages</h3>
                </div>
                <div className="space-y-4">
                  <LanguageBar language="English" level={90} />
                  <LanguageBar language="Sinhala" level={85} />
                  <LanguageBar language="Tamil" level={100} />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
