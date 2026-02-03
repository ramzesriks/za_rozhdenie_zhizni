import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

interface AnimatedSloganProps {
  onComplete: () => void;
}

export const AnimatedSlogan = ({ onComplete }: AnimatedSloganProps) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 800);
    }, 5500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  const line1 = "Все прекрасные чувства в мире весят меньше,";
  const line2 = "чем одно доброе дело...";
  const line3 = "ВСЁ что ВЫ сделаете, должно быть";
  const line4 = "для ЛЮДЕЙ как для СЕБЯ…";

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.5,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      transition: { duration: 0.8, ease: "easeInOut" as const },
    },
  };

  const wordVariants = {
    hidden: { 
      opacity: 0, 
      y: 20,
      filter: "blur(8px)",
    },
    visible: { 
      opacity: 1, 
      y: 0,
      filter: "blur(0px)",
      transition: { 
        duration: 0.5,
        ease: "easeOut" as const,
      },
    },
  };

  const renderWords = (text: string, startDelay: number = 0) => {
    return text.split(" ").map((word, index) => (
      <motion.span
        key={index}
        variants={wordVariants}
        className="inline-block mr-[0.3em]"
        custom={index + startDelay}
      >
        {word}
      </motion.span>
    ));
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-gradient-to-br from-background via-secondary to-accent"
        >
          {/* Decorative elements */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute w-[600px] h-[600px] rounded-full bg-primary blur-3xl"
          />
          
          <div className="container mx-auto px-6 relative z-10">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="max-w-4xl mx-auto text-center"
            >
              {/* First quote */}
              <div className="mb-8">
                <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-light text-foreground leading-relaxed italic">
                  {renderWords(line1)}
                </p>
                <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-light text-foreground leading-relaxed italic mt-2">
                  {renderWords(line2, line1.split(" ").length)}
                </p>
              </div>

              {/* Decorative line */}
              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ delay: 2.5, duration: 0.8, ease: "easeOut" }}
                className="w-24 h-0.5 bg-primary mx-auto my-8"
              />

              {/* Second quote - emphasized */}
              <div className="mt-8">
                <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-primary leading-relaxed">
                  {renderWords(line3, line1.split(" ").length + line2.split(" ").length + 3)}
                </p>
                <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-primary leading-relaxed mt-2">
                  {renderWords(line4, line1.split(" ").length + line2.split(" ").length + line3.split(" ").length + 4)}
                </p>
              </div>

              {/* Skip button */}
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 0.5 }}
                onClick={() => {
                  setIsVisible(false);
                  setTimeout(onComplete, 300);
                }}
                className="mt-12 text-sm text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4"
              >
                Пропустить
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
