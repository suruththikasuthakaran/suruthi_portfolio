import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Code2, Server, Monitor, Database, Wrench, Palette, BookOpen } from "lucide-react";
import { profile } from "@/data/profile";
import {
  SiJavascript, SiTypescript, SiCplusplus, SiSharp, SiDotnet,
  SiPhp, SiHtml5, SiCss, SiMysql, SiMongodb, SiSqlite,
  SiSpring, SiReact, SiBootstrap, SiTailwindcss,
  SiGit, SiGithub, SiPostman, SiAndroidstudio,
  SiIntellijidea, SiFigma, SiEclipseide
} from "react-icons/si";
import {
  TbBrandAdobePhotoshop,
  TbBrandAdobeIllustrator,
  TbBrandAdobePremiere
} from "react-icons/tb";
import { FaJava } from "react-icons/fa";
import { DiNetbeans } from "react-icons/di";
import { VscCode, VscVscode } from "react-icons/vsc";

// Icon mapping for each skill
const getSkillIcon = (skill: string) => {
  const iconMap: { [key: string]: JSX.Element } = {
    "Java": <FaJava className="w-4 h-4" />,
    "JavaScript": <SiJavascript className="w-4 h-4" />,
    "TypeScript": <SiTypescript className="w-4 h-4" />,
    "C++": <SiCplusplus className="w-4 h-4" />,
    "C#": <SiSharp className="w-4 h-4" />,
    ".NET": <SiDotnet className="w-4 h-4" />,
    "PHP": <SiPhp className="w-4 h-4" />,
    "HTML5": <SiHtml5 className="w-4 h-4" />,
    "CSS3": <SiCss className="w-4 h-4" />,
    "SQL": <Database className="w-4 h-4" />,
    "Spring Boot": <SiSpring className="w-4 h-4" />,
    "REST APIs": <Server className="w-4 h-4" />,
    "ASP.NET": <SiDotnet className="w-4 h-4" />,
    "React.js": <SiReact className="w-4 h-4" />,
    "Bootstrap": <SiBootstrap className="w-4 h-4" />,
    "Tailwind CSS": <SiTailwindcss className="w-4 h-4" />,
    "Responsive Design": <Monitor className="w-4 h-4" />,
    "MySQL": <SiMysql className="w-4 h-4" />,
    "MongoDB": <SiMongodb className="w-4 h-4" />,
    "SQLite": <SiSqlite className="w-4 h-4" />,
    "Git": <SiGit className="w-4 h-4" />,
    "GitHub": <SiGithub className="w-4 h-4" />,
    "Postman": <SiPostman className="w-4 h-4" />,
    "VS Code": <VscVscode className="w-4 h-4" />,
    "Android Studio": <SiAndroidstudio className="w-4 h-4" />,
    "Apache NetBeans": <DiNetbeans className="w-4 h-4" />,
    "Visual Studio": <VscCode className="w-4 h-4" />,
    "Eclipse": <SiEclipseide className="w-4 h-4" />,
    "IntelliJ IDEA": <SiIntellijidea className="w-4 h-4" />,
    "Adobe Photoshop": <TbBrandAdobePhotoshop className="w-4 h-4" />,
    "Illustrator": <TbBrandAdobeIllustrator className="w-4 h-4" />,
    "Premiere Pro": <TbBrandAdobePremiere className="w-4 h-4" />,
    "Figma": <SiFigma className="w-4 h-4" />,
    "Object-Oriented Programming (OOP)": <Code2 className="w-4 h-4" />,
    "Data Structures & Algorithms": <Code2 className="w-4 h-4" />,
    "SDLC": <BookOpen className="w-4 h-4" />
  };

  return iconMap[skill] || <Code2 className="w-4 h-4" />;
};

// Tech Icon Component for the Technologies & Tools section
const TechIcon = ({ icon, name }: { icon: JSX.Element; name: string }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.15, y: -8 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center gap-2 cursor-pointer group"
    >
      <div className="transition-all duration-300">
        {icon}
      </div>
      <span className="text-xs text-muted-foreground group-hover:text-foreground transition-smooth font-medium">
        {name}
      </span>
    </motion.div>
  );
};

const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["Java", "JavaScript", "TypeScript", "C++", "C#", "PHP", "HTML5", "CSS3", "SQL"],
    color: "primary",
    icon: Code2
  },
  {
    title: "Backend Development",
    skills: ["Spring Boot", "REST APIs", ".NET", "ASP.NET"],
    color: "secondary",
    icon: Server
  },
  {
    title: "Frontend Development",
    skills: ["React.js", "Bootstrap", "Tailwind CSS", "Responsive Design"],
    color: "primary",
    icon: Monitor
  },
  {
    title: "Databases",
    skills: ["MySQL", "MongoDB", "SQLite"],
    color: "secondary",
    icon: Database
  },
  {
    title: "Tools & Technologies",
    skills: ["Git", "GitHub", "Postman", "VS Code", "Android Studio", "Apache NetBeans", "Visual Studio", "Eclipse", "IntelliJ IDEA"],
    color: "primary",
    icon: Wrench
  },
  {
    title: "Design Tools",
    skills: ["Adobe Photoshop", "Illustrator", "Premiere Pro", "Figma"],
    color: "secondary",
    icon: Palette
  },
  {
    title: "Software Engineering Concepts",
    skills: ["Object-Oriented Programming (OOP)", "Data Structures & Algorithms", "SDLC"],
    color: "primary",
    icon: BookOpen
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
    <section id="skills" className="py-20 md:py-32 bg-card/50 overflow-x-hidden">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-12"
        >
          Skills &amp; <span className="text-gradient">Capabilities</span>
        </motion.h2>

        {/* Multidisciplinary Domain Overview */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12"
        >
          {profile.capabilityDomains.map((domain) => (
            <Card
              key={domain.title}
              className={
                domain.accent === "secondary"
                  ? "border-secondary/25 hover:border-secondary transition-smooth"
                  : "border-primary/25 hover:border-primary transition-smooth"
              }
            >
              <CardHeader className="pb-2">
                <CardTitle className="text-base">{domain.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-1 text-xs text-muted-foreground">
                  {domain.items.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div key={index} variants={itemVariants}>
                <Card
                  className={
                    category.color === "secondary"
                      ? "h-full border-secondary/20 hover:border-secondary transition-smooth"
                      : "h-full border-primary/20 hover:border-primary transition-smooth"
                  }
                >
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center flex-shrink-0">
                        <Icon className={category.color === "secondary" ? "w-5 h-5 text-secondary" : "w-5 h-5 text-primary"} />
                      </div>
                      <CardTitle className="text-xl">{category.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, skillIndex) => (
                        <Badge
                          key={skillIndex}
                          variant="secondary"
                          className="bg-primary/10 hover:bg-primary hover:text-primary-foreground transition-smooth flex items-center gap-1.5"
                        >
                          {getSkillIcon(skill)}
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Technologies & Tools Icon Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-6xl mx-auto mt-16"
        >
          <h3 className="text-3xl font-bold text-center mb-8">
            Technologies & <span className="text-gradient">Tools</span>
          </h3>

          <Card className="border-primary/20">
            <CardContent className="pt-8">
              <div className="flex flex-wrap justify-center gap-6">
                {/* Programming Languages */}
                <TechIcon icon={<FaJava className="w-8 h-8" style={{ color: '#f89820' }} />} name="Java" />
                <TechIcon icon={<SiJavascript className="w-8 h-8" style={{ color: '#f7df1e' }} />} name="JavaScript" />
                <TechIcon icon={<SiTypescript className="w-8 h-8" style={{ color: '#3178c6' }} />} name="TypeScript" />
                <TechIcon icon={<SiCplusplus className="w-8 h-8" style={{ color: '#00599c' }} />} name="C++" />
                <TechIcon icon={<SiSharp className="w-8 h-8" style={{ color: '#239120' }} />} name="C#" />
                <TechIcon icon={<SiPhp className="w-8 h-8" style={{ color: '#777bb4' }} />} name="PHP" />
                <TechIcon icon={<SiHtml5 className="w-8 h-8" style={{ color: '#e34f26' }} />} name="HTML5" />
                <TechIcon icon={<SiCss className="w-8 h-8" style={{ color: '#1572b6' }} />} name="CSS3" />

                {/* Frameworks & Libraries */}
                <TechIcon icon={<SiReact className="w-8 h-8" style={{ color: '#61dafb' }} />} name="React" />
                <TechIcon icon={<SiSpring className="w-8 h-8" style={{ color: '#6db33f' }} />} name="Spring Boot" />
                <TechIcon icon={<SiDotnet className="w-8 h-8" style={{ color: '#512bd4' }} />} name=".NET" />
                <TechIcon icon={<SiBootstrap className="w-8 h-8" style={{ color: '#7952b3' }} />} name="Bootstrap" />
                <TechIcon icon={<SiTailwindcss className="w-8 h-8" style={{ color: '#06b6d4' }} />} name="Tailwind" />

                {/* Databases */}
                <TechIcon icon={<SiMysql className="w-8 h-8" style={{ color: '#4479a1' }} />} name="MySQL" />
                <TechIcon icon={<SiMongodb className="w-8 h-8" style={{ color: '#47a248' }} />} name="MongoDB" />
                <TechIcon icon={<SiSqlite className="w-8 h-8" style={{ color: '#4fa3d1' }} />} name="SQLite" />

                {/* Tools */}
                <TechIcon icon={<SiGit className="w-8 h-8" style={{ color: '#f05032' }} />} name="Git" />
                <TechIcon icon={<SiGithub className="w-8 h-8" style={{ color: '#ffffff' }} />} name="GitHub" />
                <TechIcon icon={<SiPostman className="w-8 h-8" style={{ color: '#ff6c37' }} />} name="Postman" />
                <TechIcon icon={<VscVscode className="w-8 h-8" style={{ color: '#007acc' }} />} name="VS Code" />
                <TechIcon icon={<SiAndroidstudio className="w-8 h-8" style={{ color: '#3ddc84' }} />} name="Android Studio" />
                <TechIcon icon={<DiNetbeans className="w-8 h-8" style={{ color: '#1b6ac6' }} />} name="NetBeans" />
                <TechIcon icon={<VscCode className="w-8 h-8" style={{ color: '#a78bfa' }} />} name="Visual Studio" />
                <TechIcon icon={<SiEclipseide className="w-8 h-8" style={{ color: '#9f87ff' }} />} name="Eclipse" />
                <TechIcon icon={<SiIntellijidea className="w-8 h-8" style={{ color: '#e2e8f0' }} />} name="IntelliJ" />

                {/* Design Tools */}
                <TechIcon icon={<TbBrandAdobePhotoshop className="w-8 h-8" style={{ color: '#31a8ff' }} />} name="Photoshop" />
                <TechIcon icon={<TbBrandAdobeIllustrator className="w-8 h-8" style={{ color: '#ff9a00' }} />} name="Illustrator" />
                <TechIcon icon={<TbBrandAdobePremiere className="w-8 h-8" style={{ color: '#9999ff' }} />} name="Premiere Pro" />
                <TechIcon icon={<SiFigma className="w-8 h-8" style={{ color: '#f24e1e' }} />} name="Figma" />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
