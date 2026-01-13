import React from 'react';
import { Section } from '../Layout/Section';

const ScheduleItem: React.FC<{ date: string; title: string }> = ({ date, title }) => (
  <div className="group flex flex-col md:flex-row md:items-center border-b border-white/10 py-5 hover:bg-white/5 transition-colors duration-300 px-4">
    <div className="w-48 text-delta-green font-display font-bold text-xl uppercase tracking-wider mb-2 md:mb-0 group-hover:text-white transition-colors">
      {date}
    </div>
    <div className="flex-1 text-gray-300 font-sans text-lg font-light group-hover:text-delta-green transition-colors">
      {title}
    </div>
  </div>
);

export const Fold2_Calendar: React.FC = () => {
  const schedule = [
    { date: "13–17 Jan", title: "O que você NÃO vai fazer com IA" },
    { date: "20–24 Jan", title: "Setup pessoal do CEO" },
    { date: "27–31 Jan", title: "De passageiro a piloto" },
    { date: "03–07 Fev", title: "Diagnóstico: onde estamos de verdade" },
    { date: "10–14 Fev", title: "Convicção, conveniência ou constrangimento" },
    { date: "17–21 Fev", title: "O mapa de dados que você não tem" },
    { date: "24–28 Fev", title: "Processos que deveriam morrer" },
    { date: "03–07 Mar", title: "Shadow AI: proibir ou canalizar?" },
    { date: "10–14 Mar", title: "Decisões reversíveis vs irreversíveis" },
    { date: "17–21 Mar", title: "ROI de IA: o que medir de verdade" },
    { date: "24–28 Mar", title: "O piloto que não escala" },
    { date: "31 Mar–04 Abr", title: "Agenda do CEO AI-First (fechamento Q1)" },
  ];

  return (
    <Section>
      <div className="w-full max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-12 uppercase tracking-wider text-white border-l-4 border-delta-green pl-6">
          Calendário Q1
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-0">
          <div className="flex flex-col">
            {schedule.slice(0, 6).map((item, i) => (
              <ScheduleItem key={i} {...item} />
            ))}
          </div>
          <div className="flex flex-col">
             {schedule.slice(6, 12).map((item, i) => (
              <ScheduleItem key={i + 6} {...item} />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};