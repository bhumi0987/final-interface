import { useState } from "react";
import { motion } from "framer-motion";
import { User, Trash2 } from "lucide-react";

interface StudentCardProps {
  name: string;
  serialNo: string;
  className: string;
  photo?: string;
  onClick: () => void;
  onDelete?: () => void;
}

const StudentCard = ({ name, serialNo, className, photo, onClick, onDelete }: StudentCardProps) => {
  const [imageError, setImageError] = useState(false);

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onDelete && confirm(`Are you sure you want to delete ${name}'s card?`)) {
      onDelete();
    }
  };
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -12, scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className="group relative cursor-pointer touch-manipulation"
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div className="relative overflow-hidden rounded-lg sm:rounded-xl md:rounded-2xl bg-card border border-border shadow-soft hover:shadow-hover transition-all duration-300 p-3 sm:p-4 md:p-5 lg:p-6">
        {/* Animated gradient overlay */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          initial={false}
        />
        <motion.div
          className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5"
          initial={false}
          animate={{ 
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
          style={{ backgroundSize: '200% 200%' }}
        />
        
        <div className="relative flex flex-col items-center gap-3 sm:gap-4">
          {/* Avatar */}
          <motion.div 
            className="relative w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full overflow-hidden ring-2 sm:ring-3 md:ring-4 ring-primary/20 group-hover:ring-primary/40 transition-all duration-300"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-20"
              initial={false}
            />
            {photo && !imageError ? (
              <motion.img
                src={photo}
                alt={name}
                className="w-full h-full object-cover"
                initial={{ scale: 1 }}
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
                onError={() => setImageError(true)}
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full bg-gradient-primary flex items-center justify-center">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <User className="w-10 h-10 sm:w-12 sm:h-12 text-primary-foreground" />
                </motion.div>
              </div>
            )}
          </motion.div>

          {/* Info */}
          <motion.div 
            className="text-center w-full"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <motion.h3 
              className="font-semibold text-sm sm:text-base md:text-lg text-foreground mb-0.5 sm:mb-1 relative inline-block break-words max-w-full px-1"
              whileHover={{ scale: 1.05 }}
            >
              {name}
              <motion.div
                className="absolute -bottom-1 left-0 h-0.5 bg-gradient-primary"
                initial={{ width: 0 }}
                whileHover={{ width: '100%' }}
                transition={{ duration: 0.3 }}
              />
            </motion.h3>
            <motion.p 
              className="text-[10px] sm:text-xs md:text-sm text-muted-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Serial No: {serialNo}
            </motion.p>
          </motion.div>
        </div>

        {/* Delete button for custom cards */}
        {onDelete && (
          <motion.button
            initial={{ opacity: 0.7, scale: 0.9 }}
            whileHover={{ opacity: 1, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleDelete}
            className="absolute top-2 right-2 sm:top-3 sm:right-3 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-destructive/90 hover:bg-destructive flex items-center justify-center shadow-md hover:shadow-lg transition-all z-10"
            title="Delete card"
          >
            <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-destructive-foreground" />
          </motion.button>
        )}

        {/* Hover indicator - only show if no delete button */}
        {!onDelete && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileHover={{ opacity: 1, scale: 1 }}
            className="absolute top-2 right-2 sm:top-3 sm:right-3 md:top-4 md:right-4 w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 rounded-full bg-gradient-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          >
          <svg
            className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4 text-primary-foreground"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default StudentCard;
