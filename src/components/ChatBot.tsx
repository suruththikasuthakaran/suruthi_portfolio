import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
    text: string;
    isUser: boolean;
}

const ChatBot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            text: "Hi! I'm Suruththika 👋 Thanks for visiting my portfolio! I'm here to answer any questions you might have. Click on any question below or ask me directly!",
            isUser: false,
        },
    ]);
    const [inputValue, setInputValue] = useState("");

    const commonQuestions = [
        "What technologies do you work with?",
        "Tell me about your experience",
        "What projects have you worked on?",
        "What is your educational background?",
        "How can I contact you?",
        "What programming languages do you know?",
    ];

    const getResponse = (question: string): string => {
        const lowerQuestion = question.toLowerCase();

        if (lowerQuestion.includes("technolog") || lowerQuestion.includes("tech stack")) {
            return "I work with a modern tech stack including React, TypeScript, Java, Spring Boot, and MySQL. I'm experienced in both frontend and backend development, using frameworks like React.js, Vite, Spring Security, and ASP.NET. I also work with design tools like Figma and Adobe Photoshop!";
        }

        if (lowerQuestion.includes("experience") || lowerQuestion.includes("work")) {
            return "I completed a Full Stack Developer internship at Samual Ganam IT Center in September 2025, where I gained hands-on experience with React, TypeScript, and Spring Boot. I've also been working as a Freelance Graphic Designer since 2023, creating logos and branding materials. Additionally, I served as Project Manager for an event management system project in 2024.";
        }

        if (lowerQuestion.includes("project")) {
            return "I've worked on several exciting projects! My recent ones include an Enterprise Management System using Spring Boot and React with JWT authentication, a Leave Management System deployed on Microsoft Azure, and WorkAlocal - a local job platform. I've also built mobile apps like LuxeVista Resort and desktop applications. Check out my Projects section to see more details!";
        }

        if (lowerQuestion.includes("education") || lowerQuestion.includes("study") || lowerQuestion.includes("degree")) {
            return "I'm currently pursuing my BSc (Hons) in Computing and Software Engineering at ICBT Campus, affiliated with Cardiff Metropolitan University (started December 2025). I completed my Higher National Diploma (HND) in Software Engineering in August 2025 from the same institution. I'm passionate about learning and continuously improving my skills!";
        }

        if (lowerQuestion.includes("contact") || lowerQuestion.includes("email") || lowerQuestion.includes("reach")) {
            return "I'd love to connect with you! You can reach me at janasutha9@gmail.com, or connect with me on LinkedIn (suruththika-suthakaran-7bb1b3267) and GitHub (suruththikasuthakaran). Feel free to use the contact form at the bottom of this page as well!";
        }

        if (lowerQuestion.includes("programming language") || lowerQuestion.includes("languages") || lowerQuestion.includes("coding language")) {
            return "I'm proficient in several programming languages including Java, JavaScript, TypeScript, C++, C#, PHP, HTML5, CSS3, and SQL. I also speak English, Sinhala, and Tamil fluently!";
        }

        if (lowerQuestion.includes("skill")) {
            return "My core skills include full-stack development with Spring Boot and React.js, building REST APIs, database management with MySQL and MongoDB, version control with Git, and UI/UX design. I'm also strong in Object-Oriented Programming, Data Structures & Algorithms, and understanding the Software Development Life Cycle (SDLC).";
        }

        return "That's a great question! For more specific information, please scroll through my portfolio sections or reach out to me directly via the contact form. I'd be happy to discuss further!";
    };

    const handleQuestionClick = (question: string) => {
        setMessages((prev) => [
            ...prev,
            { text: question, isUser: true },
            { text: getResponse(question), isUser: false },
        ]);
    };

    const handleSendMessage = () => {
        if (inputValue.trim()) {
            setMessages((prev) => [
                ...prev,
                { text: inputValue, isUser: true },
                { text: getResponse(inputValue), isUser: false },
            ]);
            setInputValue("");
        }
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
                aria-label="Open AI Assistant"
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
                                <CardTitle className="flex items-center gap-2">
                                    <MessageCircle className="w-5 h-5" />
                                    Chat with Suruththika
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-4 space-y-4">
                                {/* Messages */}
                                <div className="h-80 overflow-y-auto space-y-3 pr-2">
                                    {messages.map((message, index) => (
                                        <div
                                            key={index}
                                            className={`flex ${message.isUser ? "justify-end" : "justify-start"}`}
                                        >
                                            <div
                                                className={`max-w-[80%] p-3 rounded-lg ${message.isUser
                                                    ? "bg-primary text-primary-foreground"
                                                    : "bg-card border border-primary/20"
                                                    }`}
                                            >
                                                <p className="text-sm">{message.text}</p>
                                            </div>
                                        </div>
                                    ))}

                                    {/* Common Questions */}
                                    {messages.length === 1 && (
                                        <div className="space-y-2">
                                            <p className="text-xs text-muted-foreground font-semibold">
                                                Common Questions:
                                            </p>
                                            {commonQuestions.map((question, index) => (
                                                <button
                                                    key={index}
                                                    onClick={() => handleQuestionClick(question)}
                                                    className="w-full text-left p-2 text-sm bg-secondary/10 hover:bg-secondary/20 rounded-lg transition-colors border border-primary/10 hover:border-primary/30"
                                                >
                                                    {question}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Input */}
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        value={inputValue}
                                        onChange={(e) => setInputValue(e.target.value)}
                                        onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                                        placeholder="Ask me anything..."
                                        className="flex-1 px-3 py-2 text-sm border border-primary/20 rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                                    />
                                    <Button
                                        size="sm"
                                        onClick={handleSendMessage}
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
