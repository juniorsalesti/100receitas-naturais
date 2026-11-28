import React, { useState, useEffect } from 'react';
import { CHECKOUT_URLS, IMAGES } from '../constants';

const PACKAGE_BONUSES = [
  {
    label: 'Bônus 1 — Plano de 30 Dias.',
    regularValue: 'R$ 67',
  },
  {
    label: 'Bônus 2 — Guia dos Chás.',
    regularValue: 'R$ 47',
  },
  {
    label: 'Bônus 3 — Saúde e Autocuidado na Horta.',
    regularValue: 'R$ 47',
  },
];

export const OfferSection: React.FC = () => {
  // Pure JS memory countdown timer (restarts on page load)
  const [timeLeft, setTimeLeft] = useState(14 * 60 + 52); // 14m 52s initial countdown

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 15 * 60));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  const formatDigits = (num: number) => String(num).padStart(2, '0');

  return (
    <section
      id="oferta"
      className="py-14 sm:py-22 bg-[#20261F] text-[#F6F1E4] relative overflow-hidden"
    >
      {/* Subtle atmospheric glow behind featured offer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 68% 45%, rgba(184, 145, 47, 0.16) 0%, rgba(29, 58, 50, 0.25) 45%, transparent 75%)',
        }}
      />

      <div className="max-w-6xl mx-auto px-3.5 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-9 sm:mb-14">
          <div className="inline-flex items-center gap-2.5 mb-2">
            <span className="h-px w-6 bg-[#B8912F]/70" aria-hidden="true" />
            <span className="text-xs sm:text-sm font-semibold tracking-widest text-[#B8912F] uppercase">
              A oferta de hoje
            </span>
            <span className="h-px w-6 bg-[#B8912F]/70" aria-hidden="true" />
          </div>
          <h2 className="font-serif-display text-2xl xs:text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#F6F1E4] tracking-tight leading-tight">
            Escolha como quer levar as 100 receitas hoje
          </h2>
        </div>

        {/* Dual Offer Pricing Grid (Asymmetric 5 / 7 split on desktop for clear hierarchy) */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* OPÇÃO 1 — Somente o Livro (R$ 10,00) */}
          <div className="lg:col-span-5 bg-[#F6F1E4] text-[#20261F] rounded-[6px] border border-[#DCD3BB] shadow-xl overflow-hidden flex flex-col justify-between">
            <div>
              {/* Top Bar */}
              <div className="bg-[#EFE7D2] text-[#333B30] py-3 px-4 text-center text-xs sm:text-[13px] font-semibold tracking-wide border-b border-[#DCD3BB]">
                Opção 1 · Acesso imediato após confirmação do pagamento
              </div>

              <div className="p-5 xs:p-6 sm:p-7">
                {/* Compact Product Preview + Title */}
                <div className="flex items-center gap-4 pb-5 border-b border-[#DCD3BB]">
                  <div className="w-20 sm:w-22 shrink-0 rounded-[4px] overflow-hidden border border-[#DCD3BB] bg-[#EFE7D2] shadow-xs">
                    <img
                      src={IMAGES.teacher.src}
                      alt="Livro 100 Receitas Tradicionais da Mestra Lin"
                      width={IMAGES.teacher.width}
                      height={IMAGES.teacher.height}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-24 sm:h-26 object-cover object-top"
                      onError={(e) => {
                        const target = e.currentTarget as HTMLImageElement;
                        if (target.src !== IMAGES.teacher.local) {
                          target.src = IMAGES.teacher.local;
                        }
                      }}
                    />
                  </div>
                  <div className="text-left">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#6B6350]">
                      Livro Principal
                    </span>
                    <h3 className="font-serif-display text-2xl sm:text-[1.7rem] font-bold text-[#20261F] leading-tight mt-0.5">
                      Somente o Livro
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#333B30] leading-snug">
                      Acesso às 100 receitas tradicionais da Mestra Lin.
                    </p>
                  </div>
                </div>

                {/* Price Block */}
                <div className="py-5 sm:py-6 text-center border-b border-[#DCD3BB]">
                  <div className="flex items-baseline justify-center gap-2">
                    <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#6B6350]">
                      Por
                    </span>
                    <span className="font-serif-display text-4xl sm:text-5xl font-bold text-[#20261F] tracking-tight tabular-nums">
                      R$ 10,00
                    </span>
                  </div>
                  <div className="mt-1.5 text-xs sm:text-[13px] text-[#6B6350] font-medium">
                    Pagamento único · Pix, cartão ou boleto
                  </div>
                </div>

                {/* Deliverables Checklist */}
                <div className="space-y-3 py-5 sm:py-6">
                  <div className="flex items-start gap-2.5 text-sm sm:text-[15px] font-semibold text-[#20261F]">
                    <span className="text-[#3E6259] font-bold text-base shrink-0 mt-0.5">
                      ✓
                    </span>
                    <span>100 Receitas Tradicionais da Mestra Lin (PDF).</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#6B6350]">
                    <span className="font-bold text-sm shrink-0 mt-0.5">—</span>
                    <span>Não inclui nenhum dos três bônus.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer CTA */}
            <div className="px-5 xs:px-6 sm:px-7 pb-6 sm:pb-7">
              <a
                id="btn-offer-book-only"
                data-offer="somente-o-livro"
                href={CHECKOUT_URLS.bookOnly}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[54px] inline-flex items-center justify-center text-center whitespace-nowrap px-4 sm:px-6 py-3.5 text-sm sm:text-base font-bold uppercase tracking-wide text-[#FDFBF7] bg-[#1D3A32] hover:bg-[#3E6259] rounded-[4px] transition-all duration-200 shadow-md active:scale-[0.98]"
              >
                QUERO SOMENTE O LIVRO
              </a>
              <p className="mt-3 text-center text-[11px] sm:text-xs text-[#6B6350] font-medium">
                ✓ 7 dias de garantia incondicional
              </p>
            </div>
          </div>

          {/* OPÇÃO 2 — Pacote Completo (R$ 27,00 — HIGHLIGHTED FLAGSHIP) */}
          <div className="lg:col-span-7 relative bg-[#FDFBF7] text-[#20261F] rounded-[6px] border-2 border-[#B8912F] shadow-[0_24px_64px_rgba(0,0,0,0.55)] ring-1 ring-[#B8912F]/40 overflow-hidden flex flex-col justify-between">
            <div>
              {/* Top Banner with Visual Identification */}
              <div className="bg-gradient-to-r from-[#172E28] via-[#1D3A32] to-[#172E28] text-[#FDFBF7] py-3.5 sm:py-4 px-4 sm:px-6 flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#B8912F]">
                <span className="inline-flex items-center gap-1.5 bg-[#B8912F] text-[#20261F] px-3 py-1 rounded-[3px] text-[11px] sm:text-xs font-extrabold tracking-wider uppercase shadow-sm">
                  ★ MELHOR ESCOLHA · MAIS VANTAJOSO
                </span>
                <span className="text-xs sm:text-[13px] font-medium text-[#EFE7D2]">
                  Acesso imediato após confirmação
                </span>
              </div>

              <div className="p-5 xs:p-6 sm:p-8">
                {/* Product Showcase Row (Mockup + Heading) */}
                <div className="flex flex-col sm:flex-row items-center gap-5 pb-6 border-b border-[#DCD3BB]">
                  <div className="w-36 xs:w-40 sm:w-40 shrink-0 rounded-[5px] bg-[#EFE7D2] border border-[#DCD3BB] p-2 shadow-md">
                    <img
                      src={IMAGES.productMockup.src}
                      alt="Pacote Completo — 100 Receitas Tradicionais da Mestra Lin e 3 Bônus"
                      width={IMAGES.productMockup.width}
                      height={IMAGES.productMockup.height}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto object-contain rounded-[3px]"
                      onError={(e) => {
                        const target = e.currentTarget as HTMLImageElement;
                        if (target.src !== IMAGES.productMockup.local) {
                          target.src = IMAGES.productMockup.local;
                        }
                      }}
                    />
                  </div>

                  <div className="text-center sm:text-left">
                    <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#B23A2E]">
                      Opção 2 · Livro Principal + 3 Bônus
                    </span>
                    <h3 className="font-serif-display text-2xl xs:text-3xl sm:text-[2rem] font-bold text-[#20261F] leading-tight mt-1">
                      Pacote Completo
                    </h3>
                    <p className="mt-2 text-xs xs:text-sm sm:text-[15px] text-[#333B30] leading-relaxed font-medium">
                      Leve o livro principal e receba os três bônus exclusivos.
                    </p>
                  </div>
                </div>

                {/* Centerpiece Price Block */}
                <div className="py-5 sm:py-6 text-center bg-[#EFE7D2]/85 -mx-5 xs:-mx-6 sm:-mx-8 px-5 xs:px-6 sm:px-8 border-b border-[#DCD3BB]">
                  <div className="flex items-baseline justify-center gap-2.5">
                    <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#333B30]">
                      Por apenas
                    </span>
                    <span className="font-serif-display text-5xl sm:text-6xl font-bold text-[#B23A2E] tracking-tight tabular-nums leading-none">
                      R$ 27,00
                    </span>
                  </div>

                  <div className="mt-3 inline-block bg-[#1D3A32] text-[#F6F1E4] text-xs sm:text-sm font-semibold px-3.5 py-1.5 rounded-[3px] border border-[#3E6259] shadow-xs">
                    Por apenas{' '}
                    <span className="text-[#B8912F] font-bold">
                      R$ 17,00 a mais
                    </span>{' '}
                    você recebe os três bônus
                  </div>

                  <div className="mt-2.5 text-xs sm:text-[13px] text-[#6B6350] font-medium">
                    Pagamento único · Pix, cartão ou boleto
                  </div>
                </div>

                {/* Visually Organized Deliverables & Bonuses */}
                <div className="py-5 sm:py-6 space-y-2.5">
                  <div className="flex items-center justify-between gap-3 p-3 rounded-[4px] bg-[#EFE7D2]/60 border border-[#DCD3BB]">
                    <div className="flex items-start gap-2.5 text-sm sm:text-base font-bold text-[#20261F]">
                      <span className="text-[#3E6259] font-bold text-base shrink-0 mt-0.5">
                        ✓
                      </span>
                      <span>100 Receitas Tradicionais da Mestra Lin.</span>
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#3E6259] shrink-0">
                      Principal
                    </span>
                  </div>

                  {PACKAGE_BONUSES.map((bonus, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-[4px] bg-[#F6F1E4] border border-[#DCD3BB]/80"
                    >
                      <div className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-[#20261F]">
                        <span className="text-[#B8912F] font-bold text-sm shrink-0 mt-0.5">
                          ✓
                        </span>
                        <span>{bonus.label}</span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0 text-[11px] sm:text-xs">
                        <span className="line-through text-[#6B6350]">
                          {bonus.regularValue}
                        </span>
                        <span className="font-bold text-[#1D3A32] uppercase tracking-wide">
                          Incluso
                        </span>
                      </div>
                    </div>
                  ))}

                  <p className="pt-1.5 text-center text-xs sm:text-[13px] text-[#333B30]">
                    Os bônus juntos valem{' '}
                    <strong className="font-bold text-[#B23A2E]">R$ 161</strong>{' '}
                    — inclusos sem custo adicional
                  </p>
                </div>
              </div>
            </div>

            {/* Footer Primary CTA */}
            <div className="px-5 xs:px-6 sm:px-8 pb-6 sm:pb-8">
              <a
                id="btn-offer-complete-package"
                data-offer="pacote-completo"
                href={CHECKOUT_URLS.completePackage}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-pulse w-full min-h-[58px] inline-flex items-center justify-center text-center whitespace-nowrap px-4 sm:px-6 py-4 text-sm sm:text-base font-extrabold uppercase tracking-wider text-[#FDFBF7] bg-[#B23A2E] hover:bg-[#8C2C22] rounded-[4px] border border-[#8C2C22] transition-all duration-200 shadow-lg shadow-[#B23A2E]/35 active:scale-[0.98]"
              >
                QUERO O PACOTE COMPLETO
              </a>
              <p className="mt-3 text-center text-[11px] sm:text-xs text-[#6B6350] font-medium">
                ✓ 7 dias de garantia incondicional
              </p>
            </div>
          </div>
        </div>

        {/* Countdown Box */}
        <div className="mt-9 sm:mt-12 max-w-md mx-auto bg-[#1D3A32]/65 border border-[#3E6259]/70 rounded-[6px] p-4 sm:p-5 text-center backdrop-blur-xs">
          <div className="flex items-center justify-center gap-1.5 sm:gap-2 font-mono font-bold text-sm sm:text-base text-[#F6F1E4]">
            <span className="bg-[#20261F] px-2.5 py-1 rounded border border-[#3E6259]">
              {formatDigits(hours)}
            </span>
            <span>:</span>
            <span className="bg-[#20261F] px-2.5 py-1 rounded border border-[#3E6259]">
              {formatDigits(minutes)}
            </span>
            <span>:</span>
            <span className="bg-[#20261F] px-2.5 py-1 rounded border border-[#3E6259]">
              {formatDigits(seconds)}
            </span>
          </div>
          <p className="mt-2 text-[11px] sm:text-xs text-[#DCD3BB]/90 font-medium">
            Condição especial encerra ao fim deste cronômetro
          </p>
        </div>
      </div>
    </section>
  );
};
