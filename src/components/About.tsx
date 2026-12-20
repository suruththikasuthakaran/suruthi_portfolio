import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Award, HeartHandshake } from "lucide-react";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { volunteering } from "@/data/experience";

const LanguageBar = ({ language, level }: { language: string; level: number }) => {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium">{language}</span>
        <span className="text-xs text-muted-foreground">{level}%</span>
      </div>
      <div
        className="h-3 bg-muted rounded-full overflow-hidden relative"
        role="progressbar"
        aria-label={`${language} proficiency`}
        aria-valuenow={level}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="h-full relative rounded-full overflow-hidden"
          style={{
            background: "linear-gradient(90deg, hsl(189 100% 56%), hsl(270 70% 65%))",
          }}
        >
          <div
            className="absolute inset-0 animate-wave-flow"
            style={{
              background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
              backgroundSize: "200% 100%",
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
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="about" className="py-20 md:py-32 overflow-x-hidden">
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
              <h3 className="text-2xl font-semibold mb-4 text-gradient">My Story &amp; Multidisciplinary Background</h3>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  My journey began in Software Engineering at {profile.education.institution} ({profile.education.period}), where I completed my studies in {profile.education.studiesCompleted} with graduation expected in {profile.education.expectedGraduation}. Starting with foundational languages like Java and C++, I progressed into full-stack web, mobile, and desktop development.
                </p>
                <p>
                  Alongside software development and QA experience at Samual Ganam IT Center and Loncey Tech, I have worked across UI/UX design, project management, business analysis, administration, and accounts assistance. Today, I also work as a Junior Graphic Designer at Black Bird (Sri Lankan Tamil OTT Platform) and as a part-time Designer, Content Strategist &amp; Social Media Manager at Sweet Art Bakery.
                </p>
                <p>
                  Outside client and employer roles, I freelance in graphic design, teach as a private tuition teacher, write technical articles on Medium and Tamil content on Substack, manage personal content channels, and contribute to community volunteering.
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
            <Card className="h-full border-primary/20 hover:border-primary transition-smooth md:hover:scale-[1.02]">
              <CardContent className="pt-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Education</h3>
                <div className="space-y-2 text-muted-foreground">
                  <p className="font-medium text-foreground">{profile.education.degree}</p>
                  <p className="text-sm">{profile.education.institution}</p>
                  <p className="text-sm text-primary font-medium">{profile.education.period}</p>
                  <div className="pt-2 space-y-1 text-sm">
                    <p>Studies completed: <span className="text-foreground">{profile.education.studiesCompleted}</span></p>
                    <p>Expected graduation: <span className="text-foreground">{profile.education.expectedGraduation}</span></p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="h-full border-secondary/20 hover:border-secondary transition-smooth md:hover:scale-[1.02]">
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
            <Card className="h-full border-primary/20 hover:border-primary transition-smooth md:hover:scale-[1.02]">
              <CardContent className="pt-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <HeartHandshake className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Teaching &amp; Volunteering</h3>
                <div className="space-y-2 text-muted-foreground text-sm">
                  <p className="font-medium text-foreground">Private Tuition Teacher</p>
                  <p>Self-employed (2022 – Present)</p>
                  <p className="font-medium text-foreground pt-2">Volunteering</p>
                  <ul className="space-y-1">
                    {volunteering.map((item) => (
                      <li key={item.id}>• {item.organization}</li>
                    ))}
                  </ul>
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
            <Card className="border-secondary/20 hover:border-secondary transition-smooth hover:shadow-lg md:hover:scale-[1.01]">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-secondary" aria-hidden="true">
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
                  {profile.languages.map((lang) => (
                    <LanguageBar key={lang.name} language={lang.name} level={lang.level} />
                  ))}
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
