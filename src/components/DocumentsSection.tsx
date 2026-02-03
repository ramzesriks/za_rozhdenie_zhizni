import { motion } from "framer-motion";
import { FileText, Download } from "lucide-react";

const documents = [
  {
    title: "Устав фонда",
    description: "Основной учредительный документ организации",
    url: "/documents/ustav-fonda.pdf",
  },
  {
    title: "Свидетельство о регистрации",
    description: "Свидетельство о государственной регистрации НКО",
    url: "/documents/svidetelstvo-gosregistratsii.pdf",
  },
  {
    title: "Лист записи ЕГРЮЛ",
    description: "Лист записи Единого государственного реестра юридических лиц",
    url: "/documents/egrul.pdf",
  },
  {
    title: "Свидетельство о постановке на налоговый учёт",
    description: "Свидетельство о постановке на учёт в налоговом органе",
    url: "/documents/svidetelstvo-nalogovaya.pdf",
  },
  {
    title: "Публичная оферта и политика конфиденциальности",
    description: "Договор пожертвования и информация об обработке персональных данных",
    url: "/documents/oferta-politika.docx",
  },
  {
    title: "Платёжные реквизиты Фонда",
    description: "Банковские реквизиты для перечисления пожертвований",
    url: "/documents/requisites.docx",
  },
];

export const DocumentsSection = () => {
  return (
    <section id="documents" className="py-20 lg:py-32 bg-cream">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-medium text-primary uppercase tracking-wider mb-4 block">
            Документы
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Документы фонда
          </h2>
          <p className="text-lg text-muted-foreground">
            Мы работаем прозрачно. Все документы доступны для ознакомления
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto space-y-4">
          {documents.map((doc, index) => (
            <motion.a
              key={doc.title}
              href={doc.url || "#"}
              target={doc.url ? "_blank" : undefined}
              rel={doc.url ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-center gap-4 p-5 bg-card rounded-xl shadow-soft hover:shadow-card transition-all group"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <FileText className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {doc.title}
                </h3>
                <p className="text-sm text-muted-foreground truncate">
                  {doc.description}
                </p>
              </div>
              <Download className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
