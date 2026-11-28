import React, { useState, useEffect } from 'react';
import { CHECKOUT_URLS, IMAGES } from '../constants';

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
    <section id="oferta" className="py-14 sm:py-24 bg-[#20261F] text-[#F6F1E4] relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-3.5 sm:px-6">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-6 sm:mb-12">
          <span className="inline-block text-xs sm:text-sm font-semibold tracking-widest text-[#B8912F] uppercase mb-1.5 sm:mb-2">
            A oferta de hoje
          </span>
          <h2 className="font-serif-display text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F6F1E4] tracking-tight leading-tight">
            Escolha como quer levar as 100 receitas hoje
          </h2>
        </div>

        {/* Product Mockup Image */}
        <div className="max-w-md mx-auto mb-8 sm:mb-14 flex justify-center min-h-[260px] xs:min-h-[300px] sm:min-h-[380px] items-center">
          <div className="relative group w-full flex justify-center">
            <div className="absolute inset-0 bg-[#3E6259]/20 blur-2xl rounded-full transform group-hover:scale-105 transition-transform" />
            <img
              src={IMAGES.productMockup.src}
              alt="Mockup do Guia da Saúde Natural Chinesa - 100 Receitas e Bônus"
              width={IMAGES.productMockup.width}
              height={IMAGES.productMockup.height}
              decoding="async"
              className="relative w-full max-w-[270px] xs:max-w-[320px] sm:max-w-[380px] h-auto object-contain rounded-[6px] shadow-2xl filter drop-shadow-[0_20px_25px_rgba(0,0,0,0.5)]"
              onError={(e) => {
                const target = e.currentTarget as HTMLImageElement;
                if (target.src !== IMAGES.productMockup.local) {
                  target.src = IMAGES.productMockup.local;
                }
              }}
            />
          </div>
        </div>

        {/* Dual Offer Pricing Cards */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          
          {/* Card 1 — Somente o Livro */}
          <div className="bg-[#F6F1E4] text-[#20261F] rounded-[6px] border border-[#DCD3BB] shadow-xl overflow-hidden flex flex-col justify-between">
            <div>
              {/* Top Bar */}
              <div className="bg-[#EFE7D2] text-[#333B30] py-3 px-4 text-center text-xs sm:text-sm font-semibold tracking-wide border-b border-[#DCD3BB]">
                Opção 1 · Acesso imediato após confirmação do pagamento
              </div>

              <div className="p-5 xs:p-6 sm:p-8">
                <div className="text-center pb-5 border-b border-[#DCD3BB]">
                  <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#20261F]">
                    Somente o Livro
                  </h3>
                  <p className="mt-2 text-xs xs:text-sm text-[#333B30] leading-relaxed">
                    Acesso às 100 receitas tradicionais da Mestra Lin.
                  </p>
                </div>

                {/* Price Presentation */}
                <div className="py-5 sm:py-6 text-center border-b border-[#DCD3BB]">
                  <div className="flex items-baseline justify-center gap-2">
                    <span className="text-xs sm:text-sm font-semibold uppercase text-[#6B6350]">Por</span>
                    <span className="font-serif-display text-4xl sm:text-5xl font-bold text-[#20261F] tracking-tight">
                      R$ 10,00
                    </span>
                  </div>
                  <div className="mt-1.5 text-xs sm:text-[13px] text-[#6B6350] font-medium">
                    Pagamento único · Pix, cartão ou boleto
                  </div>
                </div>

                {/* Checklist */}
                <div className="space-y-3 py-5 sm:py-6">
                  <div className="flex items-start gap-2.5 sm:gap-3 text-sm sm:text-base font-semibold text-[#20261F]">
                    <span className="text-[#3E6259] font-bold text-base shrink-0 mt-0.5">✓</span>
                    <span>Livro principal em PDF.</span>
                  </div>
                  <div className="flex items-start gap-2.5 sm:gap-3 text-xs sm:text-sm text-[#6B6350]">
                    <span className="font-bold text-sm shrink-0 mt-0.5">—</span>
                    <span>Não inclui nenhum dos três bônus.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-5 xs:px-6 sm:px-8 pb-6 sm:pb-8">
              <a
                id="btn-offer-book-only"
                data-offer="somente-o-livro"
                href={CHECKOUT_URLS.bookOnly}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[54px] inline-flex items-center justify-center text-center px-4 sm:px-6 py-3.5 sm:py-4 text-sm sm:text-base font-bold uppercase tracking-wide text-[#FDFBF7] bg-[#1D3A32] hover:bg-[#3E6259] rounded-[4px] transition-all duration-200 shadow-md active:scale-[0.98]"
              >
                QUERO SOMENTE O LIVRO
              </a>
              <p className="mt-3 text-center text-[11px] sm:text-xs text-[#6B6350] font-medium">
                ✓ 7 dias de garantia incondicional
              </p>
            </div>
          </div>

          {/* Card 2 — Pacote Completo (Highlighted) */}
          <div className="relative bg-[#F6F1E4] text-[#20261F] rounded-[6px] border-2 border-[#B8912F] shadow-2xl shadow-[#B8912F]/20 overflow-hidden flex flex-col justify-between lg:scale-[1.02]">
            <div>
              {/* Top Banner with Visual Seal */}
              <div className="bg-[#1D3A32] text-[#FDFBF7] py-3.5 px-4 flex flex-wrap items-center justify-center gap-2.5 border-b border-[#B8912F]">
                <span className="inline-flex items-center gap-1 bg-[#B8912F] text-[#20261F] px-2.5 py-0.5 rounded-[3px] text-[11px] sm:text-xs font-extrabold tracking-wider uppercase shadow-sm">
                  ★ MELHOR ESCOLHA
                </span>
                <span className="text-xs sm:text-sm font-semibold tracking-wide">
                  Acesso imediato após confirmação
                </span>
              </div>

              <div className="p-5 xs:p-6 sm:p-8">
                <div className="text-center pb-5 border-b border-[#DCD3BB]">
                  <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#20261F]">
                    Pacote Completo
                  </h3>
                  <p className="mt-2 text-xs xs:text-sm text-[#333B30] leading-relaxed font-medium">
                    Leve o livro principal e receba os três bônus exclusivos.
                  </p>
                </div>

                {/* Price Presentation */}
                <div className="py-5 sm:py-6 text-center bg-[#EFE7D2]/60 -mx-5 xs:-mx-6 sm:-mx-8 px-5 xs:px-6 sm:px-8 border-b border-[#DCD3BB]">
                  <div className="flex items-baseline justify-center gap-2">
                    <span className="text-xs sm:text-sm font-semibold uppercase text-[#6B6350]">Por apenas</span>
                    <span className="font-serif-display text-4xl sm:text-5xl md:text-6xl font-bold text-[#B23A2E] tracking-tight">
                      R$ 27,00
                    </span>
                  </div>
                  <div className="mt-1.5 text-xs sm:text-[13px] text-[#6B6350] font-medium">
                    Pagamento único · Pix, cartão ou boleto
                  </div>
                </div>

                {/* Value checklist */}
                <div className="space-y-3 py-5 sm:py-6">
                  <div className="flex items-start gap-2.5 sm:gap-3 text-sm sm:text-base font-semibold text-[#20261F]">
                    <span className="text-[#3E6259] font-bold text-base shrink-0 mt-0.5">✓</span>
                    <span>100 Receitas Tradicionais da Mestra Lin.</span>
                  </div>
                  <div className="flex items-start gap-2.5 sm:gap-3 text-xs sm:text-sm font-medium text-[#20261F]">
                    <span className="text-[#3E6259] font-bold text-sm shrink-0 mt-0.5">✓</span>
                    <span>Bônus 1 — Plano de 30 Dias.</span>
                  </div>
                  <div className="flex items-start gap-2.5 sm:gap-3 text-xs sm:text-sm font-medium text-[#20261F]">
                    <span className="text-[#3E6259] font-bold text-sm shrink-0 mt-0.5">✓</span>
                    <span>Bônus 2 — Guia dos Chás.</span>
                  </div>
                  <div className="flex items-start gap-2.5 sm:gap-3 text-xs sm:text-sm font-medium text-[#20261F]">
                    <span className="text-[#3E6259] font-bold text-sm shrink-0 mt-0.5">✓</span>
                    <span>Bônus 3 — Saúde e Autocuidado na Horta.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-5 xs:px-6 sm:px-8 pb-6 sm:pb-8">
              <a
                id="btn-offer-complete-package"
                data-offer="pacote-completo"
                href={CHECKOUT_URLS.completePackage}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-pulse w-full min-h-[54px] inline-flex items-center justify-center text-center px-4 sm:px-6 py-3.5 sm:py-4 text-sm sm:text-base font-bold uppercase tracking-wide text-[#FDFBF7] bg-[#B23A2E] hover:bg-[#8C2C22] rounded-[4px] transition-all duration-200 shadow-md shadow-[#B23A2E]/30 active:scale-[0.98]"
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
        <div className="mt-8 sm:mt-10 max-w-md mx-auto bg-[#1D3A32]/60 border border-[#3E6259]/60 rounded-[6px] p-4 sm:p-5 text-center">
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
          <p className="mt-2 text-[11px] sm:text-xs text-[#DCD3BB]/85 font-medium">
            Condição especial encerra ao fim deste cronômetro
          </p>
        </div>

      </div>
    </section>
  );
};

