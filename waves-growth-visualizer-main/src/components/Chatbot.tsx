import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Sparkles, Mic, MicOff } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { ScrollArea } from "./ui/scroll-area";
import Spline from "@splinetool/react-spline";

interface ChatbotProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

const Chatbot = ({ isOpen, onClose }: ChatbotProps) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hi! 👋 I'm Pixie, your friendly guide to the Codeforces Analyzer. What would you like to know?",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voicesLoaded, setVoicesLoaded] = useState(false);
  const recognitionRef = useRef<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load voices first
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        setVoicesLoaded(true);
      }
    };

    // Try loading immediately
    loadVoices();
    
    // Also listen for voices changed event
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }

    // Initialize speech recognition
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputValue(transcript);
        setIsListening(false);
      };

      recognitionRef.current.onerror = () => {
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  useEffect(() => {
    // Introduce Pixie with voice on first load - only after voices are loaded
    const hasIntroduced = sessionStorage.getItem('pixie-introduced');
    if (!hasIntroduced && isOpen && voicesLoaded) {
      setTimeout(() => {
        const introText = "Hi! I'm Pixie, your friendly guide. I can help you understand the Codeforces Analyzer, which shows your competitive programming journey with beautiful visualizations of your ratings, problems solved, and growth over time.";
        speakText(introText);
        sessionStorage.setItem('pixie-introduced', 'true');
      }, 1000);
    }
  }, [isOpen, voicesLoaded]);

  useEffect(() => {
    // Auto-scroll to bottom when new messages arrive
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const quickActions = [
    { label: "How to view student profiles?", query: "view profiles" },
    { label: "What is Codeforces?", query: "what is codeforces" },
    { label: "How to analyze performance?", query: "analyze performance" },
    { label: "About KIET verification", query: "kiet verification" },
  ];

  const toggleVoiceInput = () => {
    if (!recognitionRef.current) {
      alert("Voice recognition is not supported in your browser. Please use Chrome or Edge.");
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      // Cancel any ongoing speech
      window.speechSynthesis.cancel();
      
      // Wait a bit to ensure voices are loaded
      const speak = () => {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.9;
        utterance.pitch = 1.2;
        utterance.volume = 0.85;
        
        const voices = window.speechSynthesis.getVoices();
        
        // Find female voice only
        const femaleVoice = voices.find(voice => 
          (voice.name.toLowerCase().includes('female') || 
           voice.name.toLowerCase().includes('samantha') ||
           voice.name.toLowerCase().includes('victoria') ||
           voice.name.toLowerCase().includes('zira') ||
           voice.name.toLowerCase().includes('google uk english female') ||
           voice.name.toLowerCase().includes('microsoft zira')) &&
          !voice.name.toLowerCase().includes('male')
        );
        
        if (femaleVoice) {
          utterance.voice = femaleVoice;
        } else {
          const nonMaleVoice = voices.find(voice => 
            !voice.name.toLowerCase().includes('male') &&
            !voice.name.toLowerCase().includes('david') &&
            !voice.name.toLowerCase().includes('james')
          );
          if (nonMaleVoice) {
            utterance.voice = nonMaleVoice;
          }
        }
        
        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);
        
        window.speechSynthesis.speak(utterance);
      };
      
      if (!voicesLoaded) {
        const checkVoices = setInterval(() => {
          if (window.speechSynthesis.getVoices().length > 0) {
            clearInterval(checkVoices);
            setVoicesLoaded(true);
            speak();
          }
        }, 100);
        
        setTimeout(() => {
          clearInterval(checkVoices);
          speak();
        }, 2000);
      } else {
        speak();
      }
    }
  };

  const handleSendMessage = (text?: string) => {
    const messageText = text || inputValue.trim();
    if (!messageText) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: messageText,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");

    // Simulate bot response
    setTimeout(() => {
      const botResponse = getBotResponse(messageText.toLowerCase());
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
      
      // Speak the bot's response
      speakText(botResponse);
    }, 500);
  };

  const getBotResponse = (query: string): string => {
    if (query.includes("profile") || query.includes("student")) {
      return "To view student profiles, click on 'Students' in the navigation menu. You can search for students by name, roll number, or class. Click on any student card to view their Codeforces analysis!";
    } else if (query.includes("codeforces") || query.includes("analyzer")) {
      return "The Codeforces Analyzer is a powerful tool that visualizes your competitive programming journey! It shows your rating progression, contest performance, problem-solving patterns, and achievements over time. Unlike Codeforces itself, our analyzer preserves your complete history with beautiful charts and insights!";
    } else if (query.includes("analyze") || query.includes("performance")) {
      return "After selecting a student and verifying you're from KIET, you'll be redirected to the Codeforces analyzer. There you can see detailed statistics, rating graphs, problem-solving patterns, contest history, and much more in both light and dark modes!";
    } else if (query.includes("kiet") || query.includes("verification")) {
      return "The KIET verification ensures that only students from KIET Group of Institutions can access the analyzer. Simply confirm you're from KIET, and you'll get instant access to the analysis!";
    } else if (query.includes("help") || query.includes("how")) {
      return "I'm Pixie, and I can help you with:\n• Viewing student profiles\n• Understanding the Codeforces Analyzer\n• Analyzing performance metrics\n• KIET verification process\n\nJust ask me anything!";
    } else if (query.includes("who") || query.includes("pixie")) {
      return "I'm Pixie! Your friendly AI assistant here to guide you through the Codeforces Analyzer. I can explain features, help you navigate, and answer any questions about competitive programming analytics!";
    } else {
      return "I'm Pixie, your guide! You can ask me about viewing student profiles, understanding the Codeforces Analyzer, analyzing performance, or the verification process. What would you like to know?";
    }
  };

  const handleQuickAction = (query: string) => {
    handleSendMessage(query);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />

          {/* Chatbot Dialog - Fully responsive */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-4 right-4 left-4 sm:bottom-20 sm:right-6 sm:left-auto sm:w-[90vw] md:w-[600px] lg:w-[700px] h-[calc(100vh-8rem)] sm:h-[500px] md:h-[550px] lg:h-[600px] max-h-[calc(100vh-2rem)] sm:max-h-[calc(100vh-8rem)] z-50 rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl bg-background border border-border"
          >

            {/* Content - Split layout */}
            <div className="relative z-20 flex h-full">
              {/* Left side - Spline Character - Hidden on mobile for better space usage */}
              <div className="hidden lg:flex w-[280px] xl:w-[320px] bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5 border-r border-border relative overflow-hidden">
                <div className="absolute inset-0 spline-container">
                  <Spline 
                    scene="https://prod.spline.design/izQPaC02D0WVcN3v/scene.splinecode"
                    style={{ width: '100%', height: '100%' }}
                    onLoad={() => {
                      // Spline loaded successfully
                      console.log('Pixie loaded!');
                    }}
                  />
                  {/* Solid white strip to cover Spline watermark */}
                  <div className="absolute bottom-0 left-0 right-0 h-20 bg-white dark:bg-card pointer-events-none z-50" />
                  <div className="absolute bottom-20 left-0 right-0 h-8 bg-gradient-to-t from-white dark:from-card to-transparent pointer-events-none z-50" />
                </div>
                {/* Speaking indicator */}
                {isSpeaking && (
                  <motion.div
                    className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-primary/90 text-primary-foreground rounded-full text-xs font-medium"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="flex items-center gap-2">
                      <motion.div
                        className="flex gap-1"
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        <div className="w-1 h-3 bg-white rounded-full" />
                        <div className="w-1 h-3 bg-white rounded-full" />
                        <div className="w-1 h-3 bg-white rounded-full" />
                      </motion.div>
                      <span>Speaking...</span>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Right side - Chat */}
              <div className="flex-1 flex flex-col">
              {/* Header */}
              <div className="flex items-center justify-between p-3 sm:p-4 border-b border-border/50">
                <div className="flex items-center gap-2 sm:gap-3">
                  <motion.div
                    animate={{
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-primary flex items-center justify-center shrink-0"
                  >
                    <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-primary-foreground" />
                  </motion.div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-base sm:text-lg truncate">Pixie</h3>
                    <p className="text-[10px] sm:text-xs text-muted-foreground truncate">Your friendly AI guide</p>
                  </div>
                </div>
                <Button
                  onClick={onClose}
                  variant="ghost"
                  size="icon"
                  className="rounded-full hover:bg-secondary"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-hidden">
                <ScrollArea className="h-full p-3 sm:p-4">
                  <div ref={scrollRef} className="space-y-3 sm:space-y-4">
                    {messages.map((message) => (
                      <motion.div
                        key={message.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-[85%] sm:max-w-[80%] rounded-xl sm:rounded-2xl px-3 py-2 sm:px-4 ${
                            message.sender === "user"
                              ? "bg-gradient-primary text-primary-foreground"
                              : "bg-secondary text-secondary-foreground"
                          }`}
                        >
                          <p className="text-xs sm:text-sm whitespace-pre-line">{message.text}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </ScrollArea>
              </div>

              {/* Quick Actions */}
              {messages.length <= 2 && (
                <div className="px-3 sm:px-4 pb-2">
                  <p className="text-[10px] sm:text-xs text-muted-foreground mb-2">Quick actions:</p>
                  <div className="flex flex-wrap gap-2">
                    {quickActions.map((action, index) => (
                      <motion.button
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        onClick={() => handleQuickAction(action.query)}
                        className="text-[10px] sm:text-xs px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-secondary hover:bg-secondary/80 transition-colors"
                      >
                        {action.label}
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}

              {/* Input */}
              <div className="p-3 sm:p-4 border-t border-border/50">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage();
                  }}
                  className="flex gap-2"
                >
                  <Button
                    type="button"
                    size="icon"
                    variant={isListening ? "default" : "outline"}
                    onClick={toggleVoiceInput}
                    className={`rounded-lg sm:rounded-xl shrink-0 ${isListening ? 'bg-red-500 hover:bg-red-600' : ''}`}
                  >
                    {isListening ? (
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 0.5, repeat: Infinity }}
                      >
                        <MicOff className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </motion.div>
                    ) : (
                      <Mic className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    )}
                  </Button>
                  <Input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder={isListening ? "Listening..." : "Type or speak..."}
                    className="flex-1 rounded-lg sm:rounded-xl text-sm"
                    disabled={isListening}
                  />
                  <Button
                    type="submit"
                    size="icon"
                    className="rounded-lg sm:rounded-xl bg-gradient-primary hover:opacity-90 shrink-0"
                    disabled={!inputValue.trim() || isListening}
                  >
                    <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </Button>
                </form>
              </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Chatbot;