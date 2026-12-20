import { motion } from "framer-motion";
import { BookOpen, ExternalLink, Youtube, Instagram, Facebook, Share2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { writingPlatforms, personalSocialChannels } from "@/data/channels";

const getSocialIcon = (platform: string) => {
  switch (platform) {
    case "YouTube":
      return <Youtube className="w-5 h-5" />;
    case "Instagram":
      return <Instagram className="w-5 h-5" />;
    case "Facebook":
      return <Facebook className="w-5 h-5" />;
    default:
      return <Share2 className="w-5 h-5" />;
  }
};

const ContentAndMedia = () => {
  return (
    <section id="writing" className="py-20 md:py-32 bg-card/50 overflow-x-hidden">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-6"
        >
          Writing &amp; <span className="text-gradient">Content Channels</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-muted-foreground max-w-2xl mx-auto mb-12"
        >
          Technical writing in English, creative writing in Tamil, and personal content channels separate from client or employer accounts.
        </motion.p>

        {/* Writing Platforms */}
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6 mb-14">
          {writingPlatforms.map((platform, index) => (
            <motion.div
              key={platform.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full border-primary/20 hover:border-primary transition-smooth flex flex-col">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <BookOpen className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-1">{platform.name}</CardTitle>
                      <CardDescription className="text-primary font-medium">
                        {platform.focus}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between gap-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {platform.description}
                  </p>
                  <Button asChild variant="outline" size="sm" className="w-fit border-primary/20 hover:border-primary hover:bg-primary/10">
                    <a
                      href={platform.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      {platform.handle}
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Personal Social Media Channels */}
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <h3 className="text-2xl font-semibold">
              Personal <span className="text-gradient">Social Channels</span>
            </h3>
            <Badge variant="secondary" className="bg-secondary/15 text-secondary border border-secondary/30">
              Personal Accounts (Non-Client)
            </Badge>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {personalSocialChannels.map((channel) => (
              <Button
                key={channel.id}
                asChild
                variant="outline"
                className="h-auto py-4 px-4 justify-start gap-3 border-primary/20 hover:border-primary hover:bg-primary/10 transition-smooth"
              >
                <a href={channel.url} target="_blank" rel="noopener noreferrer">
                  <span className="text-primary flex-shrink-0">
                    {getSocialIcon(channel.platform)}
                  </span>
                  <div className="text-left min-w-0">
                    <div className="font-semibold text-sm">{channel.platform}</div>
                    <div className="text-xs text-muted-foreground truncate">
                      {channel.handle}
                    </div>
                  </div>
                </a>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContentAndMedia;
