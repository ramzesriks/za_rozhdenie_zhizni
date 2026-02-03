import { Heart, Instagram, Send } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Logo & Description */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4">
              <img 
                src="/favicon.png" 
                alt="Логотип фонда «За Рождение Жизни»" 
                className="w-10 h-10 object-contain"
              />
              <span className="font-semibold">За Рождение Жизни</span>
            </a>
            <p className="text-background/70 text-sm leading-relaxed">
              Благотворительный фонд помощи молодым мамам и их детям
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold mb-4">Навигация</h4>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-background/70 hover:text-background transition-colors text-sm">
                  О фонде
                </a>
              </li>
              <li>
                <a href="#team" className="text-background/70 hover:text-background transition-colors text-sm">
                  Команда
                </a>
              </li>
              <li>
                <a href="#documents" className="text-background/70 hover:text-background transition-colors text-sm">
                  Документы
                </a>
              </li>
              <li>
                <a href="#donate" className="text-background/70 hover:text-background transition-colors text-sm">
                  Помочь фонду
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Контакты</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li>283048, ДНР, г. Донецк,<br />пр-кт Панфилова, д. 3</li>
              <li>+7 (918) 945-24-78</li>
              <li>fondzrl@mail.ru</li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold mb-4">Мы в соцсетях</h4>
            <div className="flex gap-3">
              <a
                href="@FORTHEBIRTHOFLIFE_bot"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors"
                aria-label="Telegram"
              >
                <Send className="w-5 h-5" />
              </a>
              {/* <a
                href="#"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />              
              </a> */}
               {/* Ссылка на ВКонтакте */}
    <a
      // href="https://vk.com/ваш_профиль"  // замените на реальную ссылку
      href="#"
      className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors"
      aria-label="ВКонтакте"
    >
      <Send className="w-5 h-5" />
      {/* <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M18.48 7.18c.17-.54-.14-.82-.7-.95-1.16-.27-2.32-.4-3.49-.41-.3 0-.44.15-.5.44-.13.72-.27 1.44-.4 2.17h3.37c.43 0 .65-.15.69-.56l.33-2.01Zm-4.8 2.67h-2.45c-.15 0-.25.08-.3.23-.2.58-.42 1.27-.63 2.55-.85 3.82-.08.47.08.65.53.56 1.35-.32 2.7-.65 4.04-.98.3-.08.45-.26.38-.57-.36-1.03-.72-2.07-1.07-3.1-.22-.66-.44-1.31-.67-1.97Z"
          fill="currentColor"
        />
      </svg> */}
    </a>
            </div>
          </div>
        </div>

        {/* Data Processing Notice */}
        <div className="py-4 border-t border-background/10">
          <p className="text-xs text-background/50 text-center">
            Отправляя форму, вы соглашаетесь с обработкой технических данных (IP-адрес) 
            для обеспечения безопасности сайта.{" "}
            <a href="/privacy" className="underline hover:text-background transition-colors">
              Подробнее
            </a>
          </p>
        </div>

        {/* Bottom */}
        <div className="pt-4 border-t border-background/10">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-background/50">
              © {currentYear} Фонд «За Рождение Жизни». Все права защищены.
            </p>
            <div className="flex gap-6 text-sm text-background/50">
              <a href="/privacy" className="hover:text-background transition-colors">
                Политика конфиденциальности
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
