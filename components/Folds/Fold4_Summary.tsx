import React from 'react';
import { Section } from '../Layout/Section';

const SummaryCard = ({ number, title, items }: { number: string; title: string; items: string[] }) => (
  <div className="flex flex-col h-full bg-delta-dark/50 border border-white/10 p-8 hover:border-delta-green/50 transition-all duration-300 group">
    <div className="text-6xl font-display font-bold text-white/5 mb-4 group-hover:text-delta-green/20 transition-colors">
      {number}
    </div>
    <h3 className="text-2xl font-display font-bold text-white uppercase mb-6 h-16 flex items-end">
      {title}
    </h3>
    <div className="w-12 h-1 bg-delta-green mb-6"></div>
    <ul className="space-y-4">
      {items.map((item, i) => (
        <li key={i} className="text-gray-300 font-light text-lg leading-relaxed flex items-start">
          <span className="text-delta-green mr-2">›</span> {item}
        </li>
      ))}
    </ul>
  </div>
);

export const Fold4_Summary: React.FC = () => {
  return (
    <Section>
      <h2 className="text-4xl md:text-5xl font-display font-bold mb-20 uppercase tracking-wider text-white text-center">
        Resumo do Primeiro Trimestre
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-7xl px-4">
        <SummaryCard 
          number="01"
          title="Clareza e Setup Pessoal"
          items={[
            "Repertório", 
            "ferramentas", 
            "setup pessoal", 
            "definição de foco"
          ]}
        />
        <SummaryCard 
          number="02"
          title="Pessoas, Processos e Dados"
          items={[
            "Time e operação", 
            "pessoas", 
            "processos", 
            "dados", 
            "mapa de dados", 
            "política de IA", 
            "processo redesenhado"
          ]}
        />
        <SummaryCard 
          number="03"
          title="Decisão e ROI Estratégico"
          items={[
            "ROI estimado", 
            "decisões destravadas", 
            "Go/No-Go aplicado"
          ]}
        />
      </div>
    </Section>
  );
};