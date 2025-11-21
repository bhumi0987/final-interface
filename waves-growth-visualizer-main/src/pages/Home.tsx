import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import VantaWaves from "@/components/VantaWaves";
import Chatbot from "@/components/Chatbot";
import ChatbotButton from "@/components/ChatbotButton";

const Home = () => {
  const navigate = useNavigate();
  const [chatbotOpen, setChatbotOpen] = useState(false);

  return (
    <div className="min-h-screen">
      {/* Hero Section - Fully responsive */}
      <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
        <VantaWaves />
        
        {/* Gradient overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/50 to-background -z-10" />

        <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-4 sm:space-y-6"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                whileHover={{ scale: 1.05 }}
                className="inline-block px-4 py-2 sm:px-5 sm:py-2.5 md:px-6 md:py-3 rounded-full bg-primary/10 backdrop-blur-sm border border-primary/20 mb-3 sm:mb-4 md:mb-5 shadow-soft"
              >
                <span className="text-primary font-semibold text-base sm:text-lg md:text-xl">Codeforces Analyzer</span>
              </motion.div>

              <motion.h1 
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight px-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              >
                <motion.span 
                  className="bg-gradient-primary bg-clip-text text-transparent inline-block"
                  animate={{ 
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }}
                  transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                  style={{ backgroundSize: '200% 200%' }}
                >
                  Analyze Your Codeforces Growth
                </motion.span>
                <br />
                <motion.span 
                  className="text-foreground inline-block"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  Like Never Before
                </motion.span>
              </motion.h1>

              <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed px-4">
                Codeforces doesn't show full progress history. Our analyzer fetches your 
                Codeforces journey and visualizes growth, performance, and achievements beautifully.
              </p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="pt-6 sm:pt-8 md:pt-10"
              >
                <Button
                  onClick={() => navigate("/students")}
                  size="lg"
                  className="text-base sm:text-lg md:text-xl px-6 py-5 sm:px-8 sm:py-6 md:px-10 md:py-7 rounded-xl sm:rounded-2xl shadow-hover hover:shadow-2xl transition-all w-auto touch-manipulation"
                >
                  Explore Students
                  <svg
                    className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 ml-1.5 sm:ml-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>

      </section>

      {/* Chatbot */}
      <ChatbotButton isOpen={chatbotOpen} onClick={() => setChatbotOpen(!chatbotOpen)} />
      <Chatbot isOpen={chatbotOpen} onClose={() => setChatbotOpen(false)} />
    </div>
  );
};

export default Home;
