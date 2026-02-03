import { motion } from "framer-motion";
import { Microscope, Heart, Accessibility, HandHeart } from "lucide-react";

const programs = [
  {
    icon: Microscope,
    title: "Программа «Медицина будущего»",
    description: "Оказание благотворительной помощи, модернизация материально-технического оснащения медицинских учреждений, научно-исследовательских лабораторий, улучшение работы медицинского персонала и создание комфорта для пациентов. Организация просветительской деятельности о методах лечения и сохранения здоровья, популяризация лучших российских и международных медицинских практик.",
  },
  {
    icon: Heart,
    title: "Программа «Материнство и детство»",
    description: "Комплексная социальная, медицинская, психологическая и юридическая поддержка беременных женщин, родильниц и новорождённых, в том числе из уязвимых категорий. Цель — сохранение здоровья матери и ребенка, предоставление адресной помощи и доступа к квалифицированным специалистам.",
  },
  {
    icon: Accessibility,
    title: "Программа «Дети равных возможностей»",
    description: "Сбор средств на высокотехнологичное лечение, реабилитацию в специализированных центрах и закупку технических средств для реабилитации в домашних условиях. Организация образовательных, развлекательных и психологических мероприятий для детей-инвалидов и детей с ОВЗ, чтобы помочь им научиться жить полноценной жизнью.",
  },
  {
    icon: HandHeart,
    title: "Программа «Адресная помощь»",
    description: "Цель программы — сопровождение подопечных с момента возникновения трудной жизненной ситуации. Мы оказываем не только финансовую поддержку, но и обеспечиваем помощь в своевременной маршрутизации для получения необходимой помощи.",
  },
];

export const AboutSection = () => {
  return (
    <section id="about" className="py-20 lg:py-32 bg-cream">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-medium text-primary uppercase tracking-wider mb-4 block">
            О фонде
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Наша миссия
          </h2>
          <div className="text-lg text-muted-foreground leading-relaxed space-y-4">
            <p className="font-medium text-foreground">
              Каждая жизнь начинается с хрупкого момента.
            </p>
            <p className="italic">
              Иногда — без дома.<br />
              Иногда — без поддержки.<br />
              Иногда — раньше срока.
            </p>
            <p>
              Фонд «За рождение жизни» создан, чтобы в такие моменты человек был не один.
            </p>
            <p>
              Мы поддерживаем женщин, детей и врачей там, где решается самое главное —<br />
              <span className="font-semibold text-primary">будет ли у жизни будущее.</span>
            </p>
            <p>
              Помогая нам, вы помогаете не абстрактно.<br />
              Вы помогаете таким же людям, как вы, ваши дети или ваши родители когда-то...
            </p>
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {programs.map((program, index) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-card rounded-2xl p-6 lg:p-8 shadow-soft hover:shadow-card transition-all duration-300 flex flex-col h-full"
            >
              <motion.div 
                className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 transition-all duration-300 group-hover:bg-primary group-hover:scale-110 flex-shrink-0"
                whileHover={{ rotate: [0, -10, 10, -5, 5, 0] }}
                transition={{ duration: 0.5 }}
              >
                <program.icon className="w-7 h-7 text-primary transition-colors duration-300 group-hover:text-primary-foreground" />
              </motion.div>
              <h3 className="text-lg font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-300 flex-shrink-0">
                {program.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed flex-grow">
                {program.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
