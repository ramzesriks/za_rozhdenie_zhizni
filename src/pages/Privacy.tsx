import { ArrowLeft, Shield } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Privacy = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Вернуться на главную
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <Shield className="w-8 h-8 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">
              Политика конфиденциальности
            </h1>
          </div>

          <div className="prose prose-slate max-w-none space-y-6 text-foreground/80">
            <p className="text-lg">
              Благотворительный фонд «За Рождение Жизни» (далее — Фонд) уважает 
              вашу конфиденциальность и стремится защитить ваши персональные данные.
            </p>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                1. Какие данные мы собираем
              </h2>
              <p>При отправке формы обратной связи мы собираем:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Ваше имя</li>
                <li>Адрес электронной почты</li>
                <li>Номер телефона (при желании)</li>
                <li>Текст вашего сообщения</li>
                <li>IP-адрес (технические данные)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                2. Цели обработки данных
              </h2>
              <ul className="list-disc pl-6 space-y-1">
                <li>
                  <strong>Контактные данные</strong> — для ответа на ваши обращения 
                  и предоставления информации о деятельности Фонда
                </li>
                <li>
                  <strong>IP-адрес</strong> — исключительно для обеспечения безопасности 
                  сайта, защиты от спама и предотвращения злоупотреблений (rate-limiting)
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                3. Срок хранения данных
              </h2>
              <p>
                Все данные формы обратной связи, включая IP-адреса, автоматически 
                удаляются через <strong>90 дней</strong> после отправки сообщения.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                4. Защита данных
              </h2>
              <p>
                Мы применяем современные технические меры для защиты ваших данных, 
                включая шифрование при передаче (SSL/TLS) и ограничение доступа 
                к персональным данным только уполномоченным сотрудникам Фонда.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                5. Ваши права
              </h2>
              <p>Вы имеете право:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Запросить информацию о хранящихся данных</li>
                <li>Потребовать удаления ваших данных</li>
                <li>Отозвать согласие на обработку данных</li>
              </ul>
              <p className="mt-2">
                Для реализации этих прав свяжитесь с нами по электронной почте: 
                <a href="mailto:info@zarozhdeniezhizni.ru" className="text-primary hover:underline ml-1">
                  info@zarozhdeniezhizni.ru
                </a>
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                6. Контактная информация
              </h2>
              <p>
                Благотворительный фонд «За Рождение Жизни»<br />
                Адрес: 283048, ДНР, г. Донецк, пр-кт Панфилова, д. 3<br />
                Телефон: +7 918 945 24 78<br />
                Email: info@zarozhdeniezhizni.ru
              </p>
            </section>

            <p className="text-sm text-muted-foreground pt-4 border-t border-border">
              Дата последнего обновления: {new Date().toLocaleDateString('ru-RU', { 
                day: 'numeric', 
                month: 'long', 
                year: 'numeric' 
              })}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Privacy;
