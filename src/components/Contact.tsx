import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Mail, MapPin, Phone, Github, Linkedin, Palette, FileText } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { profile } from "@/data/profile";

const Contact = () => {
  const { toast } = useToast();

  const fallbackCopyText = (text: string): boolean => {
    try {
      const textArea = document.createElement("textarea");
      textArea.value = text;
      textArea.setAttribute("readonly", "");
      textArea.style.position = "fixed";
      textArea.style.opacity = "0";
      document.body.appendChild(textArea);
      textArea.select();
      const succeeded = document.execCommand("copy");
      document.body.removeChild(textArea);
      return succeeded;
    } catch {
      return false;
    }
  };

  const copyEmail = async () => {
    const email = profile.email;
    let copied = false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      copied = fallbackCopyText(email);
    }

    if (copied) {
      toast({
        title: "Email Copied!",
        description: `${email} has been copied to clipboard`,
      });
    } else {
      toast({
        variant: "destructive",
        title: "Could not copy email",
        description: `Please copy ${email} manually.`,
      });
    }
  };

  return (
    <section id="contact" className="py-20 md:py-32 overflow-x-hidden">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          Get In <span className="text-gradient">Touch</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto space-y-8"
        >
          <Card className="border-primary/20">
            <CardContent className="pt-6">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <h3 className="text-2xl font-semibold">Let's Connect</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    I'm open to discussing software engineering, QA, UI/UX, graphic design, content, and multidisciplinary opportunities. Feel free to reach out directly!
                  </p>

                  <div className="space-y-4 pt-2">
                    <a
                      href={`mailto:${profile.email}`}
                      className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-smooth"
                    >
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Mail className="w-5 h-5" />
                      </div>
                      <span className="break-all">{profile.email}</span>
                    </a>

                    <a
                      href={profile.phoneHref}
                      className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-smooth"
                    >
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Phone className="w-5 h-5" />
                      </div>
                      <span>{profile.phoneDisplay}</span>
                    </a>

                    <div className="flex items-center gap-3 text-muted-foreground">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <span>{profile.location}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <h3 className="text-2xl font-semibold">Professional Profiles</h3>

                  <div className="space-y-3">
                    <Button
                      asChild
                      variant="outline"
                      className="w-full justify-start gap-3 h-auto py-3.5 border-primary/20 hover:border-primary hover:bg-primary/10 transition-smooth"
                    >
                      <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
                        <Linkedin className="w-5 h-5 flex-shrink-0" />
                        <div className="text-left min-w-0">
                          <div className="font-semibold">LinkedIn</div>
                          <div className="text-xs text-muted-foreground truncate">
                            {profile.name}
                          </div>
                        </div>
                      </a>
                    </Button>

                    <Button
                      asChild
                      variant="outline"
                      className="w-full justify-start gap-3 h-auto py-3.5 border-primary/20 hover:border-primary hover:bg-primary/10 transition-smooth"
                    >
                      <a href={profile.links.github} target="_blank" rel="noopener noreferrer">
                        <Github className="w-5 h-5 flex-shrink-0" />
                        <div className="text-left min-w-0">
                          <div className="font-semibold">GitHub</div>
                          <div className="text-xs text-muted-foreground truncate">
                            {profile.links.githubHandle}
                          </div>
                        </div>
                      </a>
                    </Button>

                    <Button
                      asChild
                      variant="outline"
                      className="w-full justify-start gap-3 h-auto py-3.5 border-secondary/25 hover:border-secondary hover:bg-secondary/10 transition-smooth"
                    >
                      <a href={profile.links.behance} target="_blank" rel="noopener noreferrer">
                        <Palette className="w-5 h-5 flex-shrink-0" />
                        <div className="text-left min-w-0">
                          <div className="font-semibold">Behance</div>
                          <div className="text-xs text-muted-foreground truncate">
                            {profile.links.behanceHandle}
                          </div>
                        </div>
                      </a>
                    </Button>
                  </div>

                  <Button
                    onClick={copyEmail}
                    size="lg"
                    className="w-full glow-cyan transition-smooth hover:scale-[1.02]"
                  >
                    Copy Email Address
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Planned Dual-CV Section (Held Pending Privacy Review & Black Bird Update) */}
          <Card className="border-dashed border-primary/30 bg-card/50">
            <CardContent className="pt-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <FileText className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Curriculum Vitae (Two Tracks)</h3>
                    <p className="text-xs text-muted-foreground">
                      Updated Technical and Non-Technical PDFs will be enabled after privacy review and adding the Black Bird role.
                    </p>
                  </div>
                </div>
                <Badge variant="secondary" className="bg-secondary/15 text-secondary border border-secondary/30 text-xs">
                  Available on Request
                </Badge>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {profile.cvOptions.map((cv) => (
                  <div
                    key={cv.id}
                    className="rounded-lg border border-primary/20 bg-background/60 p-4 flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="font-semibold text-sm">{cv.title}</div>
                      <p className="text-xs text-muted-foreground mt-1">{cv.audience}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Button size="sm" variant="outline" disabled className="text-xs">
                        View PDF (Soon)
                      </Button>
                      <Button size="sm" variant="secondary" disabled className="text-xs">
                        Download (Soon)
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
