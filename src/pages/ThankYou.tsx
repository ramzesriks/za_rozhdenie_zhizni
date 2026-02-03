import { motion } from "framer-motion";
import { Heart, Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const ThankYou = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 via-background to-background flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-lg w-full text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="w-24 h-24 mx-auto mb-8 bg-gradient-to-br from-primary to-primary/60 rounded-full flex items-center justify-center shadow-lg"
        >
          <Heart className="w-12 h-12 text-primary-foreground fill-current" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
        >
          Спасибо за вашу помощь!
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-lg text-muted-foreground mb-6"
        >
          Ваше пожертвование поможет нам продолжать нашу миссию — поддерживать 
          матерей и детей, которые нуждаются в помощи.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-card rounded-2xl p-6 shadow-soft mb-8"
        >
          <p className="text-foreground font-medium mb-2">
            Каждый рубль имеет значение
          </p>
          <p className="text-sm text-muted-foreground">
            Благодаря вашей щедрости мы можем оказывать медицинскую помощь, 
            психологическую поддержку и социальную адаптацию тем, кто в этом нуждается.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button asChild variant="outline" className="gap-2">
            <Link to="/">
              <ArrowLeft className="w-4 h-4" />
              Вернуться на главную
            </Link>
          </Button>
          <Button asChild className="gap-2">
            <Link to="/#donation">
              <Heart className="w-4 h-4" />
              Помочь ещё
            </Link>
          </Button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-8 text-sm text-muted-foreground"
        >
          Если у вас есть вопросы, свяжитесь с нами через{" "}
          <Link to="/#contact" className="text-primary hover:underline">
            форму обратной связи
          </Link>
        </motion.p>
      </motion.div>
    </div>
  );
};

export default ThankYou;
