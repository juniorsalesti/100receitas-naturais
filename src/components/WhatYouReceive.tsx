import React from 'react';
import { IMAGES } from '../constants';

interface ChapterItem {
  number: string;
  chapter: string;
  title: string;
  description: string;
  tag: string;
}

const CHAPTERS: ChapterItem[] = [
  {
    number: '01',
    chapter: 'Capítulo 1',
    title: 'Receitas Tradicionais para Gripe e Resfriados',
    description: 'Chás de gengibre, infusões tônicas de raízes e vapores ancestrais para desobstruir as vias aéreas, cortar calafrios e fortalecer a imunidade logo nos primeiros sinais.',
    tag: 'Imunidade & Vias Aéreas',
  },
  {
    number: '02',
    chapter: 'Capítulo 2',
    title: 'Receitas Tradicionais para Digestão e Intestino',
    description: 'Fórmulas para combater o intestino preso, gases, queimação e estufamento após as refeições, regulando o elemento Terra (baço e estômago).',
    tag: 'Saúde Intestinal',
  },
  {
    number: '03',
    chapter: 'Capítulo 3',
    title: 'Receitas Tradicionais para Memória e Concentração',
    description: 'Bebidas e infusões para clareza mental, foco no trabalho, combate ao nevoeiro mental e nutrição profunda da mente (Shen).',
    tag: 'Foco & Mente Clara',
  },
  {
    number: '04',
    chapter: 'Capítulo 4',
    title: 'Receitas Tradicionais para Sono, Ansiedade e Relaxamento',
    description: 'Rituais noturnos e chás calmantes para desacelerar pensamentos agitados, acalmar o coração e proporcionar noites inteiras de sono restaurador.',
    tag: 'Descanso & Paz',
  },
  {
    number: '05',
    chapter: 'Capítulo 5',
    title: 'Receitas Tradicionais para Pressão Alta e Circulação',
    description: 'Preparações botânicas para aliviar a sensação de peso nas pernas, equilibrar o fluxo sanguíneo e harmonizar o elemento Fogo de forma natural.',
    tag: 'Fluxo & Circulação',
  },
  {
    number: '06',
    chapter: 'Capítulo 6',
    title: 'Receitas Tradicionais para Dores nas Articulações',
    description: 'Emplastros térmicos tradicionais, caldos fortalecedores e infusões anti-inflamatórias para joelhos, lombar, rigidez matinal e dores no corpo.',
    tag: 'Articulações & Coluna',
  },
  {
    number: '07',
    chapter: 'Capítulo 7',
    title: 'Receitas Tradicionais para Pele, Cabelo e Unhas',
    description: 'Tônicos nutritivos para brilho, firmeza e queda de cabelo, nutrindo o sangue e os líquidos corporais de dentro para fora.',
    tag: 'Beleza Ancestral',
  },
  {
    number: '08',
    chapter: 'Capítulo 8',
    title: 'Receitas Tradicionais para Energia e Disposição',
    description: 'Tônicos de revigoramento para quem acorda exausta, restaurando a energia vital (o Qi) sem causar taquicardia ou picos passageiros.',
    tag: 'Vitalidade & Qi',
  },
  {
    number: '09',
    chapter: 'Capítulo 9',
    title: 'Receitas Tradicionais para Emagrecimento e Metabolismo',
    description: 'Mistelas termogênicas suaves e estimulantes de digestão para acelerar a queima calórica, drenar retenção hídrica e eliminar toxinas acumuladas.',
    tag: 'Metabolismo & Drenagem',
  },
  {
    number: '10',
    chapter: 'Capítulo 10',
    title: 'Receitas Especiais da Mestra Lin',
    description: 'Os segredos mais guardados da tradição familiar da Mestra Lin — elixires de longevidade, combinações secretas e rituais de equilíbrio para o corpo todo.',
    tag: 'Segredos da Família Lin',
  },
];

const BONUSES = [
  {
    tag: 'BÔNUS 1',
    title: 'Plano de 30 Dias',
    description: 'Seu mês inteiro organizado receita por receita — semana a semana — pra você só seguir, sem precisar decidir nada sozinha.',
    value: 'R$ 67',
  },
  {
    tag: 'BÔNUS 2',
    title: 'Guia dos Chás',
    description: 'O passo a passo certo de tempo de infusão, temperatura da água e quantidade de folhas pra cada chá render o máximo efeito.',
    value: 'R$ 47',
  },
  {
    tag: 'BÔNUS 3',
    title: 'Saúde e Autocuidado na Horta',
    description: 'Como cultivar em casa as ervas mais usadas nas receitas — mesmo em vaso pequeno — pra você ter ingrediente fresco sempre à mão.',
    value: 'R$ 47',
  },
];

export const WhatYouReceive: React.FC = () => {
  return (
    <section id="o-que-voce-vai-receber" className="py-12 sm:py-20 bg-[#EFE7D2] border-y border-[#DCD3BB] relative">
      <div className="max-w-6xl mx-auto px-3.5 sm:px-6">
        
        {/* Apresentação do produto principal e 100 receitas + Mockup */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="inline-block text-xs sm:text-sm font-semibold tracking-widest text-[#3E6259] uppercase">
                O que você vai receber
              </span>
              <span className="text-[#DCD3BB]">·</span>
              <span className="inline-block text-xs sm:text-sm font-semibold tracking-widest text-[#B23A2E] uppercase">
                Dentro do livro
              </span>
            </div>
            <h2 className="font-serif-display text-2xl xs:text-3xl sm:text-4xl font-bold text-[#20261F] tracking-tight leading-tight">
              100 receitas divididas em 10 capítulos práticos
            </h2>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-[#333B30] font-normal leading-relaxed">
              Cada capítulo aborda um sintoma específico com receitas detalhadas: ingredientes fáceis de achar, modo de preparo exato, melhor horário para tomar e contraindicações.
            </p>
          </div>

          {/* Product Mockup Image */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group w-full max-w-[260px] xs:max-w-[300px] sm:max-w-[340px]">
              <img
                src={IMAGES.productMockup.src}
                alt="Mockup do Guia da Saúde Natural Chinesa - 100 Receitas e Bônus"
                width={IMAGES.productMockup.width}
                height={IMAGES.productMockup.height}
                decoding="async"
                className="relative w-full h-auto object-contain rounded-[6px] shadow-xl"
                onError={(e) => {
                  const target = e.currentTarget as HTMLImageElement;
                  if (target.src !== IMAGES.productMockup.local) {
                    target.src = IMAGES.productMockup.local;
                  }
                }}
              />
            </div>
          </div>
        </div>

        {/* Os 10 capítulos do livro */}
        <div className="mt-8 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {CHAPTERS.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#F6F1E4] border border-[#DCD3BB] p-4.5 sm:p-6 rounded-[4px] shadow-xs hover:shadow-md hover:border-[#3E6259]/50 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2.5 gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 bg-[#1D3A32] text-[#FDFBF7] rounded-[3px] tracking-wider uppercase">
                    <span className="text-[#B8912F]">§</span> {item.chapter}
                  </span>
                  <span className="text-[10px] sm:text-xs font-semibold px-2 sm:px-2.5 py-0.5 sm:py-1 bg-[#EFE7D2] text-[#3E6259] rounded border border-[#DCD3BB] truncate">
                    {item.tag}
                  </span>
                </div>

                <h3 className="font-serif-display text-base xs:text-lg sm:text-xl font-bold text-[#20261F] mb-1.5 sm:mb-2 leading-snug">
                  {item.title}
                </h3>

                <p className="text-xs xs:text-sm sm:text-[14.5px] text-[#333B30] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-3.5 sm:mt-4 pt-2.5 border-t border-[#DCD3BB]/80 flex items-center gap-1.5 text-xs font-semibold text-[#3E6259]">
                <span>✓ Receitas com dosagem, modo de preparo e contraindicações</span>
              </div>
            </div>
          ))}
        </div>

        {/* Apresentação dos 3 bônus */}
        <div className="mt-12 sm:mt-16 pt-10 sm:pt-12 border-t border-[#DCD3BB]">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block text-xs sm:text-sm font-semibold tracking-widest text-[#B23A2E] uppercase mb-1.5">
              Inclusos no Pacote Completo (R$ 27,00)
            </span>
            <h3 className="font-serif-display text-2xl xs:text-3xl sm:text-4xl font-bold text-[#20261F] tracking-tight leading-tight">
              3 bônus para você sair do zero direto pro resultado
            </h3>
          </div>

          <div className="mt-7 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {BONUSES.map((bonus, idx) => (
              <div
                key={idx}
                className="bg-[#F6F1E4] border border-[#DCD3BB] p-5 sm:p-6 rounded-[4px] shadow-sm flex flex-col justify-between hover:border-[#3E6259]/50 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] sm:text-xs font-bold px-2.5 py-0.5 bg-[#1D3A32] text-[#FDFBF7] rounded-[3px] tracking-wider uppercase">
                      {bonus.tag}
                    </span>
                    <span className="text-[11px] sm:text-xs font-medium text-[#6B6350]">
                      Vendido separadamente
                    </span>
                  </div>

                  <h4 className="font-serif-display text-lg xs:text-xl font-bold text-[#20261F] mb-2">
                    {bonus.title}
                  </h4>
                  <p className="text-xs xs:text-sm text-[#333B30] leading-relaxed">
                    {bonus.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#DCD3BB] flex items-center justify-between">
                  <span className="text-xs text-[#6B6350]">Valor regular:</span>
                  <span className="font-serif-display font-bold text-sm text-[#B23A2E]">
                    {bonus.value}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 sm:mt-8 bg-[#1D3A32] text-[#F6F1E4] p-4.5 sm:p-5 rounded-[4px] text-center border border-[#3E6259] shadow-md max-w-3xl mx-auto">
            <p className="text-xs xs:text-sm sm:text-base font-normal leading-relaxed">
              Os bônus juntos valem <strong className="font-bold text-[#B8912F] text-sm xs:text-base sm:text-lg">R$ 161</strong> — e estão inclusos hoje, sem custo adicional, na opção <strong className="font-bold text-[#FDFBF7]">Pacote Completo de R$ 27,00</strong>.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
