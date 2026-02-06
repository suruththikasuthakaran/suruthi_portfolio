import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, ArrowDown } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.jpg";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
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
              alt="Suruththika - Software Engineering Undergraduate"
              className="relative w-51 h-54 md:w-60 md:h-61 rounded-full object-cover border-4 border-primary/20 shadow-2xl"
            />
          </motion.div>

          <div className="flex-1 space-y-8 text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-4"
            >
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
                Hi, I'm <span className="text-gradient">Suruththika</span>
              </h1>
              <h2 className="text-2xl md:text-4xl font-semibold text-muted-foreground">
                Software Engineer | Full Stack Developer
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg md:text-xl text-muted-foreground leading-relaxed"
            >
              Software Engineering undergraduate currently pursuing BSc (Hons) at ICBT Campus, affiliated with Cardiff Metropolitan University. Fast learner, self-motivated, and enthusiastic about full-stack development with hands-on experience building web, mobile, and desktop applications through academic projects and freelance work. Passionate about developing scalable, user-friendly software solutions and growing professionally in the IT industry.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap justify-center md:justify-start gap-4"
            >
              <Button asChild size="lg" className="glow-cyan transition-smooth hover:scale-105">
                <a href="#projects">View My Work</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="transition-smooth hover:scale-105">
                <a href="#contact">Get in Touch</a>
              </Button>
              <Button asChild size="lg" variant="secondary" className="transition-smooth hover:scale-105">
                <a href="/cv.html" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                  View CV
                </a>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex justify-center md:justify-start gap-4 pt-4"
            >
              <a href="https://github.com/suruththikasuthakaran" target="_blank" rel="noopener noreferrer"
                aria-label="Visit my GitHub profile"
                className="p-3 rounded-full bg-card hover:bg-primary hover:text-primary-foreground transition-smooth hover:scale-110 glow-cyan">
                <Github className="w-6 h-6" />
              </a>
              <a href="https://www.linkedin.com/in/suruththika-suthakaran-7bb1b3267" target="_blank" rel="noopener noreferrer"
                aria-label="Visit my LinkedIn profile"
                className="p-3 rounded-full bg-card hover:bg-primary hover:text-primary-foreground transition-smooth hover:scale-110 glow-cyan">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="mailto:janasutha9@gmail.com"
                aria-label="Send me an email"
                className="p-3 rounded-full bg-card hover:bg-primary hover:text-primary-foreground transition-smooth hover:scale-110 glow-cyan">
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
        href="#about" aria-label="Scroll down to learn more about me" className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="w-6 h-6 text-primary" />
      </motion.a>
    </section>
  );
};

export default Hero;
