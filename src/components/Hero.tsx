import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Github, Linkedin, Mail, ArrowDown, Palette } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.jpg";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-24 pb-16 md:pt-28 md:pb-20">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/5 to-background"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative flex-shrink-0"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-secondary/30 rounded-full blur-2xl animate-pulse"></div>
            <img
              src={profilePhoto}
              alt={`${profile.name} - Software Engineer, Full Stack Developer, and Junior Graphic Designer`}
              className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-60 md:h-60 aspect-square rounded-full object-cover object-top border-4 border-primary/20 shadow-2xl"
            />
          </motion.div>

          <div className="flex-1 space-y-6 text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-4"
            >
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
                Hi, I'm <span className="text-gradient">{profile.shortName}</span>
              </h1>
              <p className="text-xl sm:text-2xl md:text-3xl font-semibold text-muted-foreground">
                {profile.tagline}
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto md:mx-0"
            >
              Multidisciplinary Software Engineering graduate-track candidate ({profile.education.institution}, studies completed {profile.education.studiesCompleted}, expected graduation {profile.education.expectedGraduation}) and Junior Graphic Designer at Black Bird. Experienced across full-stack development, QA, UI/UX, graphic design, content strategy, and project coordination.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="flex flex-wrap justify-center md:justify-start gap-2"
            >
              {profile.focusAreas.map((area) => (
                <Badge
                  key={area}
                  variant="secondary"
                  className="bg-card/80 border border-primary/20 text-xs font-normal"
                >
                  {area}
                </Badge>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap justify-center md:justify-start gap-4 pt-1"
            >
              <Button asChild size="lg" className="glow-cyan transition-smooth hover:scale-105">
                <a href="#projects">View My Work</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="transition-smooth hover:scale-105">
                <a href="#design" className="flex items-center gap-2">
                  <Palette className="w-4 h-4" />
                  Design &amp; UI/UX
                </a>
              </Button>
              <Button asChild size="lg" variant="secondary" className="transition-smooth hover:scale-105">
                <a href="#contact">Get in Touch</a>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex justify-center md:justify-start gap-4 pt-2"
            >
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit my GitHub profile"
                className="p-3 rounded-full bg-card hover:bg-primary hover:text-primary-foreground transition-smooth hover:scale-110 glow-cyan"
              >
                <Github className="w-6 h-6" />
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit my LinkedIn profile"
                className="p-3 rounded-full bg-card hover:bg-primary hover:text-primary-foreground transition-smooth hover:scale-110 glow-cyan"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href={profile.links.behance}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit my Behance portfolio"
                className="p-3 rounded-full bg-card hover:bg-primary hover:text-primary-foreground transition-smooth hover:scale-110 glow-cyan"
              >
                <Palette className="w-6 h-6" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Send me an email"
                className="p-3 rounded-full bg-card hover:bg-primary hover:text-primary-foreground transition-smooth hover:scale-110 glow-cyan"
              >
                <Mail className="w-6 h-6" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      <motion.a
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
        href="#about"
        aria-label="Scroll down to learn more about me"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
      >
        <ArrowDown className="w-6 h-6 text-primary" />
      </motion.a>
    </section>
  );
};

export default Hero;
