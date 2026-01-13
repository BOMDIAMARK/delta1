import React from 'react';
import { Section } from '../Layout/Section';

const TimeBlock = ({ time, title, children }: { time?: string; title?: string; children?: React.ReactNode }) => (
  <div className="relative flex border-l-2 border-delta-green/30 pl-8 pb-12 last:pb-0 last:border-l-0">
    <div className="absolute -left-[9px] top-0 w-4 h-4 bg-black border-2 border-delta-green rounded-full shadow-[0_0_10px_#00FF99]"></div>
    <div className="flex flex-col items-start text-left">
      {time && <span className="text-delta-green font-display font-bold text-2xl mb-1">{time}</span>}
      {title && <h3 className="text-white font-sans text-xl font-medium uppercase tracking-wide mb-3">{title}</h3>}
      <div className="text-gray-400 font-light text-lg">
        {children}
      </div>
    </div>
  </div>
);

export const Fold3_Structure: React.FC = () => {
  return (
    <Section>
      <div className="w-full max-w-4xl text-center">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-20 uppercase tracking-wider text-white">
          Estrutura de Cada Encontro
        </h2>

        <div className="flex flex-col items-start mx-auto max-w-2xl">
          <TimeBlock time="(20min)" title="Abertura provocativa">
            <p>Conceito, dado ou caso real</p>
          </TimeBlock>

          <TimeBlock title="Rodada de contexto">
            <p>3–4 CEOs compartilham onde estão naquele tema</p>
          </TimeBlock>

          <TimeBlock time="(40min)" title="Discussão coletiva">
            <p>Dores, soluções, experiências cruzadas</p>
          </TimeBlock>

          <TimeBlock time="(15min)" title="Fechamento">
            <p>Uma ação clara + quem traz caso na próxima</p>
          </TimeBlock>
        </div>
      </div>
    </Section>
  );
};