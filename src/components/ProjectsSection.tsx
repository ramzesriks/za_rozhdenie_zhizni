import { motion } from "framer-motion";
import { Calendar, MapPin, Users, ArrowRight, Heart, MessageCircle, Handshake, Sparkles, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";

// Festival images
import festival1 from "@/assets/festival/festival-1.jpeg";
import festival2 from "@/assets/festival/festival-2.jpg";
import festival3 from "@/assets/festival/festival-3.jpeg";
import festival4 from "@/assets/festival/festival-4.jpg";
import festival5 from "@/assets/festival/festival-5.jpeg";
import festival6 from "@/assets/festival/festival-6.jpg";

const festivalImages = [
  { src: festival1, alt: "Участницы фестиваля материнства" },
  { src: festival2, alt: "Зрители на мероприятии" },
  { src: festival3, alt: "Организаторы фестиваля" },
  { src: festival4, alt: "Будущие мамы на фестивале" },
  { src: festival5, alt: "Самая лучшая мама" },
  { src: festival6, alt: "Гости фестиваля материнства" },
];
interface Project {
  title: string;
  description: string;
  date: string;
  location: string;
  participants?: string;
  type: "event" | "project";
}

const projects: Project[] = [
  {
    title: "День защиты детей",
    description: "Праздничное мероприятие для детей из малообеспеченных семей с подарками, развлекательной программой и угощениями.",
    date: "1 июня 2026",
    location: "Донецк",
    participants: "150+ детей",
    type: "event",
  },
  {
    title: "Помощь перинатальному центру",
    description: "Закупка современного медицинского оборудования для отделения неонатологии и реанимации новорождённых.",
    date: "Постоянно",
    location: "ДРПЦ им. проф. В.К. Чайки",
    type: "project",
  },
  {
    title: "Программа поддержки молодых мам",
    description: "Ежемесячная адресная помощь молодым мамам, оказавшимся в трудной жизненной ситуации: продуктовые наборы, детские товары первой необходимости.",
    date: "Постоянно",
    location: "ДНР",
    participants: "50+ семей",
    type: "project",
  },
  {
    title: "Благотворительный концерт",
    description: "Концерт в поддержку фонда с участием известных артистов. Все собранные средства направлены на помощь детям.",
    date: "",
    location: "Донецк",
    type: "event",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 lg:py-32 bg-cream">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-medium text-primary uppercase tracking-wider mb-4 block">
            Наша деятельность
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Проекты и Мероприятия Фонда
          </h2>
          <p className="text-lg text-muted-foreground">
            Вместе с Вами мы поддерживаем проекты, которые дарят светлое будущее и надежду!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-gradient-to-br from-primary/5 via-card to-accent/10 rounded-3xl p-8 lg:p-12 shadow-card mb-12 border border-primary/10"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-primary text-primary-foreground uppercase tracking-wider">
              Главный проект
            </span>
            <span className="text-xs font-medium px-3 py-1.5 rounded-full bg-accent text-accent-foreground">
              1 марта 2026
            </span>
          </div>
          
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-6">
            Республиканский Фестиваль Материнства и Детства
          </h3>
          
          <div className="space-y-6 text-muted-foreground">
            <p className="text-lg leading-relaxed">
              <strong className="text-foreground">1 марта 2026 года</strong> при поддержке фонда распахнет свои двери «Республиканский Фестиваль Материнства» — образовательный и вдохновляющий проект для беременных женщин Донбасса.
            </p>
            
            <p className="text-lg font-medium text-foreground italic">
              Это фестиваль, объединяющий заботу, образование и поддержку будущих мам.
            </p>

            <div className="bg-card/80 rounded-2xl p-6 border border-border/50">
              <p className="font-semibold text-foreground mb-4">Фестиваль создаёт живое пространство, где женщины смогут:</p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <MessageCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>получить достоверные знания от врачей и специалистов</span>
                </li>
                <li className="flex items-start gap-3">
                  <Handshake className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>пообщаться и найти новых подруг</span>
                </li>
                <li className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>почувствовать уверенность, спокойствие и внимание</span>
                </li>
                <li className="flex items-start gap-3">
                  <Heart className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>вспомнить, что беременность — не испытание, а чудо!</span>
                </li>
              </ul>
            </div>

            <div className="border-l-4 border-primary pl-6 py-2">
              <p className="font-semibold text-foreground mb-2">Цель проекта —</p>
              <p>восстановить и укрепить культуру осознанного материнства, дать каждой женщине поддержку, вдохновение и веру в будущее!</p>
            </div>

            <p>
              Мы объединяем медиков, психологов, педагогов, партнёров и бренды, чтобы вместе создавать сообщество, где <strong className="text-foreground">забота — не просто слова, а реальные действия и присутствие рядом.</strong>
            </p>

            <div className="bg-accent/30 rounded-2xl p-6 border border-accent">
              <div className="flex items-center gap-2 mb-3">
                <Leaf className="w-5 h-5 text-accent-foreground" />
                <span className="font-semibold text-foreground">Для партнёров и компаний —</span>
              </div>
              <p className="mb-3">
                это возможность стать частью важной миссии: помочь женщинам Донбасса пройти один из самых чувствительных периодов жизни с теплом и уверенностью.
              </p>
              <p>
                Фестиваль знакомит будущих мам с современными российскими товарами, укрепляет доверие к брендам, которые заботятся не только о продукте, но и о тех, для кого он создан — <strong className="text-foreground">о людях, семьях, жизни.</strong>
              </p>
            </div>

            <p className="text-xl font-medium text-primary text-center pt-4">
              ✨ Здесь рождаются не только дети —<br />
              здесь рождается надежда, уверенность и новая культура материнства!
            </p>

            {/* Photo Gallery */}
            <div className="pt-8">
              <h4 className="font-semibold text-foreground mb-4 text-center">Фотографии с мероприятий</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {festivalImages.map((image, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="relative overflow-hidden rounded-xl aspect-[4/3] group cursor-pointer"
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-card rounded-2xl p-6 lg:p-8 shadow-soft hover:shadow-card transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  project.type === "event" 
                    ? "bg-accent text-accent-foreground" 
                    : "bg-primary/10 text-primary"
                }`}>
                  {project.type === "event" ? (
                    <Calendar className="w-6 h-6" />
                  ) : (
                    <Users className="w-6 h-6" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                      project.type === "event"
                        ? "bg-accent text-accent-foreground"
                        : "bg-primary/10 text-primary"
                    }`}>
                      {project.type === "event" ? "Мероприятие" : "Проект"}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4 text-primary" />
                      <span>{project.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4 text-primary" />
                      <span>{project.location}</span>
                    </div>
                    {project.participants && (
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4 text-primary" />
                        <span>{project.participants}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Button variant="outline" size="lg" className="group">
            Все проекты и мероприятия
            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
