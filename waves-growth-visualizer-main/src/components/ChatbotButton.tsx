import { motion } from "framer-motion";
import { MessageCircle, X } from "lucide-react";

interface ChatbotButtonProps {
  isOpen: boolean;
  onClick: () => void;
}

const ChatbotButton = ({ isOpen, onClick }: ChatbotButtonProps) => {
  return (
    <motion.button
      onClick={onClick}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 p-3 sm:p-4 rounded-full bg-gradient-primary shadow-hover hover:shadow-2xl transition-all group"
      aria-label={isOpen ? "Close help" : "Get help"}
    >
      <motion.div
        animate={isOpen ? { rotate: 180 } : { rotate: 0 }}
        transition={{ duration: 0.3 }}
      >
        {isOpen ? (
          <X className="w-5 h-5 sm:w-6 sm:h-6 text-primary-foreground" />
        ) : (
          <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 text-primary-foreground" />
        )}
      </motion.div>

      {/* Pulse animation when closed */}
      {!isOpen && (
        <>
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-primary"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.5, 0, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-primary"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.3, 0, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
          />
        </>
      )}

      {/* Tooltip - hidden on mobile */}
      {!isOpen && (
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          whileHover={{ opacity: 1, x: 0 }}
          className="hidden sm:block absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-2 bg-card border border-border rounded-lg shadow-soft whitespace-nowrap pointer-events-none"
        >
          <span className="text-sm font-medium">Need Help?</span>
        </motion.div>
      )}
    </motion.button>
  );
};

export default ChatbotButton;