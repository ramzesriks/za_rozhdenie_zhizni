import { useState } from "react";
import { motion } from "framer-motion";
import { HeartHandshake, MessageCircle, X, Mail, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export const DonationSection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const scrollToContact = () => {
    setIsModalOpen(false);
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="donate" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="text-sm font-medium text-primary uppercase tracking-wider mb-4 block">
            Поддержка
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Помочь фонду
          </h2>
          <p className="text-lg text-muted-foreground">
            Ваша помощь меняет жизни. Каждое пожертвование направляется на 
            поддержку молодых мам и их детей
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-lg mx-auto"
        >
          <div className="bg-card rounded-3xl p-6 sm:p-8 shadow-card">
            {/* Header */}
            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-border">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Wallet className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Пожертвования</h3>
                <p className="text-sm text-muted-foreground">Поддержите наш фонд</p>
              </div>
            </div>

            {/* Info Content */}
            <div className="space-y-4 mb-6">
              <div className="bg-primary/5 rounded-xl p-5 border border-primary/10">
                <p className="text-foreground text-center leading-relaxed">
                  Мы готовим удобный способ онлайн-пожертвований. 
                  Совсем скоро здесь появится возможность поддержать фонд в несколько кликов.
                </p>
              </div>
              
              <div className="text-center text-muted-foreground text-sm">
                А пока вы можете связаться с нами напрямую
              </div>
            </div>

            {/* Contact Button */}
            <Button 
              size="lg" 
              className="w-full h-14 text-base shadow-button"
              onClick={() => setIsModalOpen(true)}
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Помочь фонду
            </Button>

            {/* Note */}
            <p className="text-xs text-center text-muted-foreground mt-4">
              Мы ценим вашу поддержку и готовы ответить на любые вопросы
            </p>
          </div>

          {/* Trust Badge */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex items-center justify-center gap-2 mt-6 text-muted-foreground"
          >
            <HeartHandshake className="w-4 h-4 text-primary" />
            <span className="text-sm">Более 500 семей уже получили помощь</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center text-xl">
              Спасибо за желание помочь!
            </DialogTitle>
            <DialogDescription className="text-center pt-4 text-base leading-relaxed">
              На данный момент мы настраиваем платежный сервис. Скоро здесь появится 
              возможность сделать пожертвование онлайн.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 pt-4">
            <div className="bg-muted/50 rounded-xl p-4 text-center">
              <p className="text-muted-foreground text-sm">
                Если вы хотите помочь прямо сейчас, пожалуйста, свяжитесь с нами 
                через форму обратной связи.
              </p>
            </div>
            
            <Button 
              className="w-full h-12"
              onClick={scrollToContact}
            >
              <Mail className="w-4 h-4 mr-2" />
              Перейти к форме связи
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};
