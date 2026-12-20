import { useState } from "react";
import { motion } from "framer-motion";
import { Palette, ExternalLink, Image as ImageIcon } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { profile } from "@/data/profile";
import {
  designCategories,
  designWorks,
  type DesignCategory,
  type DesignWorkItem,
} from "@/data/designWork";

const DesignPortfolio = () => {
  const [activeCategory, setActiveCategory] = useState<DesignCategory>("All");
  const [selectedWork, setSelectedWork] = useState<DesignWorkItem | null>(null);

  const filteredWorks =
    activeCategory === "All"
      ? designWorks
      : designWorks.filter((item) => item.category === activeCategory);

  return (
    <section id="design" className="py-20 md:py-32 overflow-x-hidden">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-6"
        >
          Graphic Design &amp; <span className="text-gradient">UI/UX</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-muted-foreground max-w-2xl mx-auto mb-12"
        >
          Visual design, social media creatives, branding, and UI/UX explorations. Browse my published work on Behance or check back as approved design pieces are added here.
        </motion.p>

        {/* Behance Spotlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto mb-12"
        >
          <Card className="border-secondary/30 hover:border-secondary transition-smooth bg-gradient-to-br from-secondary/10 via-card to-primary/5">
            <CardContent className="p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
                <div className="w-12 h-12 rounded-lg bg-secondary/15 flex items-center justify-center flex-shrink-0">
                  <Palette className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-1">Behance Creative Portfolio</h3>
                  <p className="text-sm text-muted-foreground">
                    View my curated design and UI/UX showcase at{" "}
                    <span className="text-foreground font-medium">{profile.links.behanceHandle}</span>.
                  </p>
                </div>
              </div>
              <Button asChild size="lg" className="glow-cyan transition-smooth hover:scale-105 flex-shrink-0">
                <a
                  href={profile.links.behance}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  Visit Behance
                  <ExternalLink className="w-4 h-4" />
                </a>
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap justify-center gap-2 mb-10 max-w-4xl mx-auto"
          role="tablist"
          aria-label="Filter design work by category"
        >
          {designCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <Button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                variant={isActive ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveCategory(category)}
                className={
                  isActive
                    ? "glow-cyan"
                    : "border-primary/20 hover:border-primary hover:bg-primary/10"
                }
              >
                {category}
              </Button>
            );
          })}
        </div>

        {/* Scalable Gallery or Clean Empty State */}
        {filteredWorks.length > 0 ? (
          <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredWorks.map((item) => (
              <Card
                key={item.id}
                className="overflow-hidden border-primary/20 hover:border-primary transition-smooth group cursor-pointer"
                onClick={() => setSelectedWork(item)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedWork(item);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Preview ${item.title}`}
              >
                <div className="aspect-[4/3] bg-muted overflow-hidden">
                  <img
                    src={item.imageSrc}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                    {item.year && (
                      <span className="text-xs text-primary font-medium flex-shrink-0">
                        {item.year}
                      </span>
                    )}
                  </div>
                  <CardDescription>{item.category}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tools.map((tool) => (
                      <Badge key={tool} variant="secondary" className="bg-primary/10 text-xs">
                        {tool}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="max-w-3xl mx-auto">
            <Card className="border-dashed border-primary/30 bg-card/40">
              <CardContent className="py-10 px-6 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <ImageIcon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold">
                  Gallery Ready for Approved Design Assets
                </h3>
                <p className="text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed">
                  Only approved, non-confidential artwork will be published here across social media creatives, business cards, logos, branding, marketing materials, and UI/UX. In the meantime, explore published work on Behance.
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Lightbox Preview Modal */}
        <Dialog open={selectedWork !== null} onOpenChange={(open) => !open && setSelectedWork(null)}>
          <DialogContent className="max-w-3xl border-primary/20">
            {selectedWork && (
              <>
                <DialogHeader>
                  <DialogTitle>{selectedWork.title}</DialogTitle>
                  <DialogDescription>
                    {selectedWork.category}
                    {selectedWork.year ? ` · ${selectedWork.year}` : ""}
                  </DialogDescription>
                </DialogHeader>
                <div className="rounded-lg overflow-hidden bg-muted max-h-[65vh] flex items-center justify-center">
                  <img
                    src={selectedWork.imageSrc}
                    alt={selectedWork.alt}
                    className="max-h-[65vh] w-auto object-contain"
                  />
                </div>
                {selectedWork.description && (
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {selectedWork.description}
                  </p>
                )}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {selectedWork.tools.map((tool) => (
                      <Badge key={tool} variant="secondary" className="bg-primary/10 text-xs">
                        {tool}
                      </Badge>
                    ))}
                  </div>
                  {selectedWork.externalUrl && (
                    <Button asChild size="sm" variant="outline">
                      <a
                        href={selectedWork.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5"
                      >
                        View Source
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </Button>
                  )}
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default DesignPortfolio;
