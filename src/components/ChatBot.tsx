import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { profile } from "@/data/profile";
import { experiences, volunteering } from "@/data/experience";
import { projects } from "@/data/projects";
import { writingPlatforms } from "@/data/channels";

interface Message {
  text: string;
  isUser: boolean;
}

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      text: `Hi! I'm ${profile.shortName}. Thanks for visiting my portfolio! Click any common question below or ask about my software engineering, QA, design, writing, experience, education, or contact details.`,
      isUser: false,
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const commonQuestions = [
    "What projects have you worked on?",
    "Tell me about your experience",
    "What is your educational background?",
    "Where can I see your graphic design work?",
    "Do you write articles or have social channels?",
    "How can I contact you?",
  ];

  const getResponse = (question: string): string => {
    const q = question.toLowerCase();

    // Check project intent BEFORE experience/work so "projects have you worked on" matches accurately.
    if (/\b(project|projects|portfolio|github|repo|repos|lms|workalocal|enterprise)\b/.test(q)) {
      const topTitles = projects.slice(0, 4).map((p) => p.title).join(", ");
      return `My Featured Projects section includes ${projects.length} documented projects such as ${topTitles}, plus mobile and desktop apps like LuxeVista Resort, Upcountry Warriors, and The Paws Shop. Additional projects (DriverSafeAI, Soil Grain AI, Fashion E-Commerce Website, CozyComfort API, KickBlast Judo, and more) are listed pending verified CV details and confidentiality review. Explore public repos at ${profile.links.githubRepos}.`;
    }

    if (/\b(design|designer|graphic|creative|behance|ui\/ux|ux|poster|logo|branding)\b/.test(q)) {
      return `I work as a Junior Graphic Designer at Black Bird (Sri Lankan Tamil OTT Platform, since 18 December 2026), part-time Designer, Content Strategist & Social Media Manager at Sweet Art Bakery (since August 2026), and as a Freelance Graphic Designer. You can view my curated creative portfolio on Behance: ${profile.links.behance}.`;
    }

    if (/\b(write|writing|article|articles|blog|medium|substack|tamil|youtube|instagram|facebook|pinterest|social)\b/.test(q)) {
      const platforms = writingPlatforms.map((w) => `${w.name} (${w.focus}: ${w.url})`).join(" and ");
      return `I publish on ${platforms}. You can also find my personal content channels (YouTube @9artferux, Instagram @art_9_ferux, Facebook, and Pinterest 9artstoredesigns) in the Writing & Content Channels section.`;
    }

    if (/\b(volunteer|volunteering|community|sirakukal|salesforce|ohana)\b/.test(q)) {
      const orgs = volunteering.map((v) => v.organization).join(" and ");
      return `My community volunteering includes ${orgs}. Detailed roles and dates will be added once reviewed from my Non-Technical CV.`;
    }

    if (/\b(cv|resume|download|pdf)\b/.test(q)) {
      return "Two updated CV tracks are planned in the Contact section: a Technical CV and a Non-Technical CV. They are currently marked as pending privacy review and update with my Black Bird role. Feel free to email me directly in the meantime!";
    }

    if (/\b(education|study|degree|university|icbt|cardiff|graduat|graduation)\b/.test(q)) {
      return `I pursued ${profile.education.degree} at ${profile.education.institution} (${profile.education.period}). My studies were completed in ${profile.education.studiesCompleted}, with graduation expected in ${profile.education.expectedGraduation}.`;
    }

    if (/\b(contact|email|phone|call|reach|linkedin|hire)\b/.test(q)) {
      return `You can reach me at ${profile.email} or ${profile.phoneDisplay}, or connect via LinkedIn (${profile.links.linkedin}), GitHub (${profile.links.github}), and Behance (${profile.links.behance}). Check the Contact section at the bottom of the page for quick links and email copy.`;
    }

    if (/\b(experience|work|job|career|black bird|sweet art|loncey|samual|intern|internship|tuition|teacher)\b/.test(q)) {
      const summary = experiences
        .slice(0, 4)
        .map((e) => `${e.role}${e.organization ? ` at ${e.organization}` : ""} (${e.period})`)
        .join("; ");
      return `My recent roles include: ${summary}. I also freelance in graphic design and work as a self-employed Private Tuition Teacher (2022 – Present). Check the Experience section for the full timeline.`;
    }

    if (/\b(programming|languages|speak|spoken|tamil|english|sinhala)\b/.test(q)) {
      return "I work with Java, JavaScript, TypeScript, C++, C#, PHP, HTML5, CSS3, and SQL. I speak Tamil, English, and Sinhala.";
    }

    if (/\b(technolog|tech|stack|skill|skills|tools|framework|database|qa)\b/.test(q)) {
      return "My technical stack includes React.js, TypeScript, Spring Boot, .NET / ASP.NET, REST APIs, MySQL, MongoDB, SQLite, Git, GitHub, and Postman, plus design tools like Figma, Photoshop, Illustrator, and Premiere Pro. I also have experience spanning QA, UI/UX, project management, business analysis, content strategy, and operations.";
    }

    return "That's a great question! Please browse the sections on this page or reach out directly via the Contact section at the bottom of this page.";
  };

  const handleQuestionClick = (question: string) => {
    setMessages((prev) => [
      ...prev,
      { text: question, isUser: true },
      { text: getResponse(question), isUser: false },
    ]);
  };

  const handleSendMessage = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      { text: trimmed, isUser: true },
      { text: getResponse(trimmed), isUser: false },
    ]);
    setInputValue("");
  };

  return (
    <>
      {/* Floating Chat Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-primary text-primary-foreground shadow-lg hover:shadow-xl transition-all hover:scale-110"
        aria-label={isOpen ? "Close portfolio Q&A assistant" : "Open portfolio Q&A assistant"}
        aria-expanded={isOpen}
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-24 right-6 z-40 w-96 max-w-[calc(100vw-3rem)]"
          >
            <Card className="border-primary/20 shadow-2xl">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <MessageCircle className="w-5 h-5" />
                  Ask About {profile.shortName}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-4">
                <div className="h-80 overflow-y-auto space-y-3 pr-2" role="log" aria-live="polite">
                  {messages.map((message, index) => (
                    <div
                      key={index}
                      className={`flex ${message.isUser ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[85%] p-3 rounded-lg break-words ${
                          message.isUser
                            ? "bg-primary text-primary-foreground"
                            : "bg-card border border-primary/20"
                        }`}
                      >
                        <p className="text-sm">{message.text}</p>
                      </div>
                    </div>
                  ))}

                  {messages.length === 1 && (
                    <div className="space-y-2">
                      <p className="text-xs text-muted-foreground font-semibold">
                        Common Questions:
                      </p>
                      {commonQuestions.map((question) => (
                        <button
                          key={question}
                          type="button"
                          onClick={() => handleQuestionClick(question)}
                          className="w-full text-left p-2 text-sm bg-secondary/10 hover:bg-secondary/20 rounded-lg transition-colors border border-primary/10 hover:border-primary/30"
                        >
                          {question}
                        </button>
                      ))}
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        handleSendMessage();
                      }
                    }}
                    placeholder="Ask a question..."
                    aria-label="Ask a question about Suruththika"
                    className="flex-1 px-3 py-2 text-sm border border-primary/20 rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                  <Button
                    type="button"
                    size="sm"
                    onClick={handleSendMessage}
                    aria-label="Send message"
                    className="px-3"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatBot;
