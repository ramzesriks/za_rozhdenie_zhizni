import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import directorPhoto from "@/assets/team/kuchkovoy-viktor.jpg";

const DirectorWelcomeSection = () => {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-rose-50 via-pink-50 to-amber-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            Обращение директора фонда
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative bg-white/80 backdrop-blur-sm rounded-3xl shadow-[0_8px_40px_-12px_rgba(0,0,0,0.12)] p-8 md:p-12 border border-rose-100/50"
          >
            {/* Decorative corner flourishes with staggered animations */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.5, x: 10, y: 10 }}
              whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
              viewport={{ once: true }}
              className="absolute top-4 left-4 w-12 h-12 border-l-2 border-t-2 border-amber-200/60 rounded-tl-xl" 
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.5, x: -10, y: 10 }}
              whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5, ease: "easeOut" }}
              viewport={{ once: true }}
              className="absolute top-4 right-4 w-12 h-12 border-r-2 border-t-2 border-amber-200/60 rounded-tr-xl" 
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.5, x: 10, y: -10 }}
              whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="absolute bottom-4 left-4 w-12 h-12 border-l-2 border-b-2 border-amber-200/60 rounded-bl-xl" 
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.5, x: -10, y: -10 }}
              whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7, ease: "easeOut" }}
              viewport={{ once: true }}
              className="absolute bottom-4 right-4 w-12 h-12 border-r-2 border-b-2 border-amber-200/60 rounded-br-xl" 
            />

            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
              {/* Director Photo */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true }}
                className="flex-shrink-0"
              >
                <div className="relative">
                  <div className="w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-rose-200 shadow-xl">
                    <img
                      src={directorPhoto}
                      alt="Виктор Викторович Кучковой - директор фонда"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* Decorative ring */}
                  <div className="absolute -inset-3 rounded-full border-2 border-dashed border-rose-300 opacity-50" />
                  {/* Subtle glow effect */}
                  <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-amber-200/20 to-rose-200/20 blur-xl -z-10" />
                </div>
              </motion.div>

              {/* Quote and Signature */}
              <div className="flex-1 text-center md:text-left relative">
                {/* Large decorative quote icon */}
                <div className="absolute -top-2 -left-4 md:-left-8 opacity-20">
                  <Quote className="w-16 h-16 md:w-24 md:h-24 text-amber-400 rotate-180" strokeWidth={1} />
                </div>
                
                {/* Opening quotation mark */}
                <div className="text-7xl md:text-8xl text-amber-300/40 font-serif leading-none mb-2 hidden md:block select-none" style={{ fontFamily: 'Georgia, serif' }}>
                  «
                </div>
                
                <blockquote className="text-lg md:text-xl text-foreground/80 font-serif italic leading-relaxed mb-8 relative z-10">
                  Фонд «За Рождение Жизни» создан, чтобы объединить передовые медицинские технологии и человеческое милосердие. Мы сопровождаем каждую жизнь с момента её зарождения, обеспечивая профессиональную поддержку тем, кто в ней особенно нуждается. Наша общая цель — сделать так, чтобы материнство было защищенным, а детство — полным возможностей.
                </blockquote>

                {/* Decorative divider with leaf flourish */}
                <div className="flex items-center justify-center md:justify-start gap-4 mb-6">
                  <div className="h-px w-12 bg-gradient-to-r from-transparent to-amber-300" />
                  <svg 
                    viewBox="0 0 24 24" 
                    className="w-6 h-6 text-amber-400/70"
                    fill="currentColor"
                  >
                    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.8-.1 2.6-.3C10.3 20.1 7 16.4 7 12c0-2.9 1.3-5.5 3.3-7.3.5-.4.5-1.1 0-1.5-.4-.5-1.1-.5-1.5 0C6.1 5.6 4.5 8.6 4.5 12c0 5.2 3.7 9.5 8.5 10.4-.3 0-.7.1-1 .1C5.4 22.5.5 17.6.5 11.5S5.4.5 11.5.5c4.6 0 8.5 2.8 10.2 6.8.3.6.9 1 1.5.8.6-.2 1-.9.8-1.5C21.8 1.9 17 0 11.5 0 5.1 0 0 5.1 0 11.5S5.1 23 11.5 23c.5 0 1-.1 1.5-.1 5.3-.9 9.5-5.2 10.4-10.4.1-.5-.1-1-.1-1.5C23 5.1 18 0 12 0c-.7 0-1.3.6-1.3 1.3S11.3 2.6 12 2.6V2z" />
                  </svg>
                  <div className="h-px w-12 bg-gradient-to-l from-transparent to-amber-300" />
                </div>

                {/* Signature with elegant styling */}
                <div className="pt-2">
                  <p 
                    className="text-xl md:text-2xl font-semibold text-foreground mb-2 tracking-wide"
                    style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                  >
                    Виктор Викторович Кучковой
                  </p>
                  <p 
                    className="text-sm md:text-base text-muted-foreground/80 italic"
                    style={{ fontFamily: 'Georgia, serif' }}
                  >
                    Учредитель и директор фонда, врач-невролог, к.э.н.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DirectorWelcomeSection;
