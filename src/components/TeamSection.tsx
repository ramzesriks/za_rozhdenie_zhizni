import { motion } from "framer-motion";
import { User } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useState } from "react";
import kuchkovoyPhoto from "@/assets/team/kuchkovoy-viktor.jpg";
import chaikaPhoto from "@/assets/team/chaika-vladimir.jpg";
import demishevaPhoto from "@/assets/team/demisheva-sofia.jpg";
import zheleznayaPhoto from "@/assets/team/zheleznaya-anna.jpg";
import kuchkovayaPhoto from "@/assets/team/kuchkovaya-yulia.jpg";
import fistalPhoto from "@/assets/team/fistal-emil.jpg";
import shapovalovPhoto from "@/assets/team/shapovalov-alexey.jpg";

interface TeamMember {
  name: string;
  role: string;
  description: string;
  fullDescription: string;
  awards?: string[];
  category: "director" | "board" | "council";
  photo: string;
}

const teamMembers: TeamMember[] = [
  {
    name: "Владимир Кириллович Чайка",
    role: "Председатель Попечительского совета",
    description: "Президент ГБУ ДНР «ДРПЦ им. проф. В.К. Чайки». Чл.-корр. РАН, д.м.н., профессор. Герой труда ДНР, Заслуженный деятель науки и техники.",
    fullDescription: "Президент ГБУ ДНР «ДРПЦ им. проф. В.К. Чайки» МЗ ДНР, заведующий кафедрой акушерства, гинекологии, перинатологии, детской и подростковой гинекологии ФГБОУ ВО ДонГМУ Минздрава России.",
    awards: [
      "Член-корреспондент РАН",
      "Доктор медицинских наук, профессор",
      "Герой труда ДНР",
      "Заслуженный деятель науки и техники",
    ],
    category: "director",
    photo: chaikaPhoto,
  },
  {
    name: "Эмиль Яковлевич Фесталь",
    role: "Член Попечительского совета",
    description: "Президент ФГБУ «Институт неотложной и восстановительной хирургии им. В.К. Гусака» Минздрава РФ, профессор, Герой труда ДНР.",
    fullDescription: "Президент Федерального государственного бюджетного учреждения «Института неотложной и восстановительной хирургии им. В.К. Гусака» Министерства здравоохранения Российской Федерации, профессор, Герой труда ДНР. Депутат Народного Совета Донецкой Народной Республики, член комитета Народного Совета по труду, занятости, социальной политике и делам ветеранов.",
    awards: [
      "Государственная премия Украины в области науки и техники (2002) — за разработку и внедрение новых методов диагностики и раннего хирургического лечения глубоких ожогов и их последствий",
      "Премия «Призвание» (2008) — в номинации «Специальная премия Первого канала» в составе интернациональной группы врачей",
      "Почётное звание «Заслуженный деятель науки и техники Украины» (2008)",
      "Орден «За заслуги» II степени (2013)",
      "Премия «Гордость страны» за 2012 год в номинации «Врач года» от фонда Виктора Пинчука (2013)",
      "Почётный гражданин Макеевки (2013)",
      "Нагрудный знак «За научные и образовательные достижения» Минобрнауки Украины (2014)",
      "Почётный знак «Слава Донетчины» I степени (2014)",
      "Почётная грамота Народного Совета Донецкой Народной Республики (2017)",
      "Знак отличия «Шахтерская доблесть» III степени (2017)",
      "Почётный гражданин Донецка (2017)",
      "Премия «Человек года ДНР» в номинации «За достижения в сфере здравоохранения» (2018)",
      "Почётное звание «Герой Труда Донецкой Народной Республики» (2018) с вручением медали «Золотая звезда Героя Труда ДНР»",
      "Почётный знак Народного Совета Донецкой Народной Республики (2019)",
      "Почётное звание «Заслуженный врач Донецкой Народной Республики» (2019)",
    ],
    category: "council",
    photo: fistalPhoto,
  },
  {
    name: "Алексей Геннадьевич Шаповалов",
    role: "Член Попечительского совета",
    description: "Заместитель главного врача по акушерско-гинекологической помощи ГБУ ДНР «ДРПЦ им. проф. В. К. Чайки», к.м.н.",
    fullDescription: "Заместитель главного врача по акушерско-гинекологической помощи Государственного бюджетного учреждения Донецкой Народной Республики «Донецкий республиканский перинатальный центр им. проф. В. К. Чайки», кандидат медицинских наук.",
    category: "board",
    photo: shapovalovPhoto,
  },
  
  {
    name: "Анна Александровна Железная",
    role: "Член Руководящего совета",
    description: "Главный врач ГБУ ДНР «ДРПЦ им. проф. В. К. Чайки», д.м.н., профессор. Депутат Народного Совета ДНР, Заслуженный работник здравоохранения РФ.",
    fullDescription: "Доктор медицинских наук, профессор, главный врач Государственного бюджетного учреждения Донецкой Народной Республики «Донецкий республиканский перинатальный центр им. проф. В. К. Чайки». Депутат Народного Совета Донецкой Народной Республики, член комитета Народного Совета по здравоохранению, охране материнства и детства. Заслуженный работник здравоохранения Российской Федерации, Заслуженный врач Донецкой Народной Республики.",
    awards: [
      "Нагрудный знак «Отличник здравоохранения ДНР» (10.01.2018)",
      "Почётное звание «Заслуженный врач Донецкой Народной Республики» (11.06.2021)",
      "Благодарность Министра здравоохранения РФ М.А. Мурашко за участие в реализации мероприятий по спасению жизни и здоровья людей (26.12.2022)",
      "Почётное звание «Заслуженный работник здравоохранения Российской Федерации» (28.02.2023)",
      "Почётная грамота ФГБОУ ВО «ДонГМУ им. М. Горького» Минздрава РФ за профессионализм и добросовестный труд (2023)",
      "Знак отличия «Медицинская слава» Министерства здравоохранения ДНР (02.06.2023)",
      "Диплом Администрации г. Донецк ДНР за победу в конкурсе «Трудовая доблесть Донецка» (2024)",
      "Благодарственное письмо Совета Федерации Федерального собрания РФ за безупречный профессионализм (2024)",
      "Благодарность Правительства Донецкой Народной Республики за добросовестный труд (2024)",
      "Благодарность Министра здравоохранения РФ М.А. Мурашко за хороший и добросовестный труд (06.05.2024)",
      "Благодарность Президента РФ В.В. Путина за активное участие в подготовке и проведении общественно значимых мероприятий (13.12.2024)",
    ],
    category: "council",
    photo: zheleznayaPhoto,
  },
  {
    name: "Виктор Викторович Кучковой",
    role: "Учредитель и директор фонда",
    description: "Врач-невролог, к.э.н. Заместитель главного врача по организационно-методической работе ГБУ ДНР «ДРПЦ им. проф. В. К. Чайки».",
    fullDescription: "Врач-невролог, заместитель главного врача по организационно-методической работе ГБУ ДНР «ДРПЦ им. проф. В. К. Чайки», кандидат экономических наук.",
    category: "board",
    photo: kuchkovoyPhoto,
  },
  {
    name: "София Григорьевна Демишева",
    role: "Член Руководящего совета",
    description: "Врач-акушер-гинеколог, к.м.н. Заведующая отделением патологии беременности №2 ГБУ ДНР «ДРПЦ им. проф. В.К. Чайки».",
    fullDescription: "Врач-акушер-гинеколог, заведующая отделением патологии беременности №2 ГБУ ДНР «ДРПЦ им. проф. В.К. Чайки», кандидат медицинских наук.",
    category: "council",
    photo: demishevaPhoto,
  },
  {
    name: "Юлия Александровна Кучковая",
    role: "Член Руководящего совета",
    description: "Медицинская сестра, ГБУ ДНР «Республиканский клинический дерматовенерологический диспансер».",
    fullDescription: "ГБУ ДНР «Республиканский клинический дерматовенерологический диспансер», медицинская сестра.",
    category: "council",
    photo: kuchkovayaPhoto,
  },
  
];

// export const TeamSection = () => {
//   const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

//   return (
//     <section id="team" className="py-20 lg:py-32 bg-background">
//       <div className="container mx-auto px-4">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6 }}
//           className="text-center max-w-3xl mx-auto mb-16"
//         >
//           <span className="text-sm font-medium text-primary uppercase tracking-wider mb-4 block">
//             Команда
//           </span>
//           <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
//             Руководство и Попечительский совет
//           </h2>
//           <p className="text-lg text-muted-foreground">
//             Наша команда состоит из профессионалов, объединённых общей целью — 
//             помогать тем, кто в этом нуждается
//           </p>
//         </motion.div>

//         <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
//           {teamMembers.map((member, index) => (
//             <motion.div
//               key={member.name}
//               initial={{ opacity: 0, scale: 0.95 }}
//               whileInView={{ opacity: 1, scale: 1 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.5, delay: index * 0.1 }}
//               className="group bg-card rounded-2xl p-6 shadow-soft hover:shadow-card transition-all cursor-pointer"
//               onClick={() => setSelectedMember(member)}
//             >
//               <div className="flex flex-col gap-4">
//                 <div className="flex items-center gap-4">
//                   {member.photo ? (
//                     <img 
//                       src={member.photo} 
//                       alt={member.name}
//                       className="w-16 h-16 rounded-full object-cover flex-shrink-0"
//                     />
//                   ) : (
//                     <div className={`w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 ${
//                       member.category === 'director' 
//                         ? 'bg-gradient-to-br from-primary to-primary/60' 
//                         : member.category === 'board'
//                         ? 'bg-gradient-to-br from-secondary to-secondary/60'
//                         : 'bg-gradient-to-br from-primary/20 to-accent'
//                     }`}>
//                       <User className={`w-8 h-8 ${member.category === 'director' || member.category === 'board' ? 'text-primary-foreground' : 'text-primary'}`} />
//                     </div>
//                   )}
//                   <div>
//                     <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
//                       {member.name}
//                     </h3>
//                     <p className={`text-sm font-medium ${
//                       member.category === 'director' 
//                         ? 'text-primary' 
//                         : member.category === 'board'
//                         ? 'text-secondary-foreground'
//                         : 'text-muted-foreground'
//                     }`}>
//                       {member.role}
//                     </p>
//                   </div>
//                 </div>
//                 <p className="text-sm text-muted-foreground leading-relaxed">
//                   {member.description}
//                 </p>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>

//       <Dialog open={!!selectedMember} onOpenChange={() => setSelectedMember(null)}>
//         <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
//           {selectedMember && (
//             <>
//               <DialogHeader>
//                 <div className="flex items-center gap-4 mb-4">
//                   <img 
//                     src={selectedMember.photo} 
//                     alt={selectedMember.name}
//                     className="w-20 h-20 rounded-full object-cover"
//                   />
//                   <div>
//                     <DialogTitle className="text-xl">{selectedMember.name}</DialogTitle>
//                     <p className={`text-sm font-medium mt-1 ${
//                       selectedMember.category === 'director' 
//                         ? 'text-primary' 
//                         : selectedMember.category === 'board'
//                         ? 'text-secondary-foreground'
//                         : 'text-muted-foreground'
//                     }`}>
//                       {selectedMember.role}
//                     </p>
//                   </div>
//                 </div>
//                 <DialogDescription className="text-base text-foreground">
//                   {selectedMember.fullDescription}
//                 </DialogDescription>
//               </DialogHeader>

//               {selectedMember.awards && selectedMember.awards.length > 0 && (
//                 <div className="mt-6">
//                   <h4 className="font-semibold text-foreground mb-3">Награды и регалии:</h4>
//                   <ul className="space-y-2">
//                     {selectedMember.awards.map((award, index) => (
//                       <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
//                         <span className="text-primary mt-1">•</span>
//                         <span>{award}</span>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               )}
//             </>
//           )}
//         </DialogContent>
//       </Dialog>
//     </section>
//   );
// };

export const TeamSection = () => {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  
  // Разделяем на две группы
  const councilMembers = teamMembers.filter(m => m.category === "board" || m.category === "director");
  const directorMembers = teamMembers.filter(m => m.category === "council");
  const lastMember = directorMembers.pop(); // Последний (Юлия) отдельно

  return (
    <section id="team" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-medium text-primary uppercase tracking-wider mb-4 block">
            Команда
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Руководство и Попечительский совет
          </h2>
          <p className="text-lg text-muted-foreground">
            Наша команда состоит из профессионалов, объединённых общей целью — 
            помогать тем, кто в этом нуждается
          </p>
        </motion.div>

        {/* Попечительский совет */}
        <h3 className="text-2xl font-bold text-foreground mb-8 text-center">
          Попечительский совет
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {councilMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-card rounded-2xl p-6 shadow-soft hover:shadow-card transition-all cursor-pointer"
              onClick={() => setSelectedMember(member)}
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  {member.photo ? (
                    <img 
                      src={member.photo} 
                      alt={member.name}
                      className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                    />
                  ) : (
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 ${
                      member.category === 'director' 
                        ? 'bg-gradient-to-br from-primary to-primary/60' 
                        : member.category === 'board'
                        ? 'bg-gradient-to-br from-secondary to-secondary/60'
                        : 'bg-gradient-to-br from-primary/20 to-accent'
                    }`}>
                      <User className={`w-8 h-8 ${member.category === 'director' || member.category === 'board' ? 'text-primary-foreground' : 'text-primary'}`} />
                    </div>
                  )}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                      {member.name}
                    </h3>
                    <p className={`text-sm font-medium ${
                      member.category === 'director' 
                        ? 'text-primary' 
                        : member.category === 'board'
                        ? 'text-secondary-foreground'
                        : 'text-muted-foreground'
                    }`}>
                      {member.role}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {member.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
{/* Руководящий совет */}
        <h3 className="text-2xl font-bold text-foreground mb-8 text-center">
          Руководящий совет
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {directorMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-card rounded-2xl p-6 shadow-soft hover:shadow-card transition-all cursor-pointer"
              onClick={() => setSelectedMember(member)}
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  {member.photo ? (
                    <img 
                      src={member.photo} 
                      alt={member.name}
                      className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                    />
                  ) : (
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-primary/20 to-accent`}>
                      <User className="w-8 h-8 text-primary" />
                    </div>
                  )}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                      {member.name}
                    </h3>
                    <p className="text-sm font-medium text-muted-foreground">
                      {member.role}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {member.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Последний блок по центру */}
        {lastMember && (
          <div className="flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="group bg-card rounded-2xl p-6 shadow-soft hover:shadow-card transition-all cursor-pointer w-full sm:max-w-sm"
              onClick={() => setSelectedMember(lastMember)}
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  {lastMember.photo ? (
                    <img 
                      src={lastMember.photo} 
                      alt={lastMember.name}
                      className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-primary/20 to-accent">
                      <User className="w-8 h-8 text-primary" />
                    </div>
                  )}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                      {lastMember.name}
                    </h3>
                    <p className="text-sm font-medium text-muted-foreground">
                      {lastMember.role}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {lastMember.description}
                </p>
              </div>
            </motion.div>
          </div>
        )}
{/* Dialog остаётся как было */}
        <Dialog open={!!selectedMember} onOpenChange={() => setSelectedMember(null)}>
          <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
            {selectedMember && (
              <>
                <DialogHeader>
                  <div className="flex items-center gap-4 mb-4">
                    <img 
                      src={selectedMember.photo} 
                      alt={selectedMember.name}
                      className="w-20 h-20 rounded-full object-cover"
                    />
                    <div>
                      <DialogTitle className="text-xl">{selectedMember.name}</DialogTitle>
                      <p className={`text-sm font-medium mt-1 ${
                        selectedMember.category === 'director' 
                          ? 'text-primary' 
                          : selectedMember.category === 'board'
                          ? 'text-secondary-foreground'
                          : 'text-muted-foreground'
                      }`}>
                        {selectedMember.role}
                      </p>
                    </div>
                  </div>
                  <DialogDescription className="text-base text-foreground">
                    {selectedMember.fullDescription}
                  </DialogDescription>
                </DialogHeader>
                {selectedMember.awards && selectedMember.awards.length > 0 && (
                  <div className="mt-6">
                    <h4 className="font-semibold text-foreground mb-3">Награды и регалии:</h4>
                    <ul className="space-y-2">
                      {selectedMember.awards.map((award, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="text-primary mt-1">•</span>
                          <span>{award}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};
