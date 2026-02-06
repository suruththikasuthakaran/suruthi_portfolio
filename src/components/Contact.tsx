import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, MapPin, Phone, Github, Linkedin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();

  const copyEmail = () => {
    navigator.clipboard.writeText("janasutha9@gmail.com");
    toast({
      title: "Email Copied!",
      description: "janasutha9@gmail.com has been copied to clipboard",
    });
  };

  return (
    <section id="contact" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          Get In <span className="text-gradient">Touch</span>
        </h2>

        <div className="max-w-4xl mx-auto">
          <Card className="border-primary/20">
            <CardContent className="pt-6">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <h3 className="text-2xl font-semibold mb-6">Let's Connect</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    I'm always interested in hearing about new projects and opportunities.
                    Whether you have a question or just want to say hi, feel free to reach out!
                  </p>

                  <div className="space-y-4 pt-4">
                    <button
                      onClick={copyEmail}
                      className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-smooth cursor-pointer"
                    >
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Mail className="w-5 h-5" />
                      </div>
                      <span>janasutha9@gmail.com</span>
                    </button>

                    <div className="flex items-center gap-3 text-muted-foreground">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Phone className="w-5 h-5" />
                      </div>
                      <span>+94 75 672 0980</span>
                    </div>

                    <div className="flex items-center gap-3 text-muted-foreground">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <span>Jaffna, Sri Lanka</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <h3 className="text-2xl font-semibold mb-6">Social Links</h3>

                  <div className="space-y-4">
                    <Button
                      asChild
                      variant="outline"
                      className="w-full justify-start gap-3 h-auto py-4 border-primary/20 hover:border-primary hover:bg-primary/10 transition-smooth"
                    >
                      <a href="https://github.com/suruththikasuthakaran" target="_blank" rel="noopener noreferrer">
                        <Github className="w-5 h-5" />
                        <div className="text-left">
                          <div className="font-semibold">GitHub</div>
                          <div className="text-xs text-muted-foreground">@suruththikasuthakaran</div>
                        </div>
                      </a>
                    </Button>

                    <Button
                      asChild
                      variant="outline"
                      className="w-full justify-start gap-3 h-auto py-4 border-primary/20 hover:border-primary hover:bg-primary/10 transition-smooth"
                    >
                      <a href="https://www.linkedin.com/in/suruththika-suthakaran-7bb1b3267" target="_blank" rel="noopener noreferrer">
                        <Linkedin className="w-5 h-5" />
                        <div className="text-left">
                          <div className="font-semibold">LinkedIn</div>
                          <div className="text-xs text-muted-foreground">Suruththika Suthakaran</div>
                        </div>
                      </a>
                    </Button>
                  </div>

                  <div className="pt-6">
                    <Button
                      onClick={copyEmail}
                      size="lg"
                      className="w-full glow-cyan transition-smooth hover:scale-105"
                    >
                      Copy Email Address
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;