import React from 'react';
import { CHECKOUT_URLS } from '../constants';

export const FinalCTA: React.FC = () => {
  return (
    <section className="py-14 sm:py-24 bg-[#EFE7D2] border-t border-[#DCD3BB] relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
        
        <h2 className="font-serif-display text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-bold text-[#20261F] tracking-tight leading-tight mb-4 sm:mb-6">
          Se você chegou até aqui, vale a pena tentar.
        </h2>

        <p className="max-w-2xl mx-auto text-sm xs:text-base sm:text-lg text-[#333B30] leading-relaxed mb-8 sm:mb-12 font-normal">
          Escolha sua opção e leve 100 receitas construídas ao longo de gerações — com dose certa, modo de preparo e contraindicações claras. Se funcionar pra você, é uma rotina pra vida toda. Se não funcionar, você tem 7 dias pra pedir de volta.
        </p>

        {/* Two Offer Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7 max-w-4xl mx-auto text-left items-stretch">
          
          {/* Option 1 */}
          <div className="bg-[#F6F1E4] border border-[#DCD3BB] rounded-[6px] p-5 sm:p-7 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#DCD3BB]">
                <h3 className="font-serif-display text-xl sm:text-2xl font-bold text-[#20261F]">
                  Somente o Livro
                </h3>
                <span className="font-serif-display text-2xl sm:text-3xl font-bold text-[#20261F]">
                  R$ 10,00
                </span>
              </div>
              <p className="mt-3 text-xs sm:text-sm text-[#333B30]">
                Acesso às 100 receitas tradicionais da Mestra Lin.
              </p>
              <ul className="mt-4 space-y-2 text-xs sm:text-sm text-[#20261F]">
                <li className="flex items-start gap-2 font-medium">
                  <span className="text-[#3E6259] font-bold">✓</span>
                  <span>Livro principal em PDF.</span>
                </li>
                <li className="flex items-start gap-2 text-[#6B6350]">
                  <span className="font-bold">—</span>
                  <span>Não inclui os três bônus.</span>
                </li>
              </ul>
            </div>

            <div className="mt-6">
              <a
                id="btn-final-book-only"
                data-offer="somente-o-livro"
                href={CHECKOUT_URLS.bookOnly}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[50px] inline-flex items-center justify-center text-center px-4 py-3 text-xs sm:text-sm font-bold uppercase tracking-wide text-[#FDFBF7] bg-[#1D3A32] hover:bg-[#3E6259] rounded-[4px] transition-all duration-200 shadow-sm active:scale-[0.98]"
              >
                QUERO SOMENTE O LIVRO
              </a>
            </div>
          </div>

          {/* Option 2 (Highlighted) */}
          <div className="bg-[#F6F1E4] border-2 border-[#B8912F] rounded-[6px] p-5 sm:p-7 shadow-lg shadow-[#B8912F]/15 flex flex-col justify-between relative">
            <div>
              <div className="mb-3">
                <span className="inline-flex items-center gap-1 bg-[#B8912F] text-[#20261F] px-2.5 py-0.5 rounded-[3px] text-[10px] sm:text-xs font-extrabold tracking-wider uppercase">
                  ★ MELHOR ESCOLHA
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#DCD3BB]">
                <h3 className="font-serif-display text-xl sm:text-2xl font-bold text-[#20261F]">
                  Pacote Completo
                </h3>
                <span className="font-serif-display text-2xl sm:text-3xl font-bold text-[#B23A2E]">
                  R$ 27,00
                </span>
              </div>
              <p className="mt-3 text-xs sm:text-sm text-[#333B30] font-medium">
                Leve o livro principal e receba os três bônus exclusivos.
              </p>
              <ul className="mt-4 space-y-2 text-xs sm:text-sm text-[#20261F]">
                <li className="flex items-start gap-2 font-semibold">
                  <span className="text-[#3E6259] font-bold">✓</span>
                  <span>100 Receitas Tradicionais da Mestra Lin.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#3E6259] font-bold">✓</span>
                  <span>Bônus 1 — Plano de 30 Dias.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#3E6259] font-bold">✓</span>
                  <span>Bônus 2 — Guia dos Chás.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#3E6259] font-bold">✓</span>
                  <span>Bônus 3 — Saúde e Autocuidado na Horta.</span>
                </li>
              </ul>
            </div>

            <div className="mt-6">
              <a
                id="btn-final-complete-package"
                data-offer="pacote-completo"
                href={CHECKOUT_URLS.completePackage}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-pulse w-full min-h-[50px] inline-flex items-center justify-center text-center px-4 py-3 text-xs sm:text-sm font-bold uppercase tracking-wide text-[#FDFBF7] bg-[#B23A2E] hover:bg-[#8C2C22] rounded-[4px] transition-all duration-200 shadow-md shadow-[#B23A2E]/25 active:scale-[0.98]"
              >
                QUERO O PACOTE COMPLETO
              </a>
            </div>
          </div>

        </div>

        <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm text-[#6B6350]">
          <span>✓ Pagamento 100% Seguro</span>
          <span className="hidden xs:inline">·</span>
          <span>✓ 7 Dias de Garantia nas duas opções</span>
          <span className="hidden sm:inline">·</span>
          <span>✓ Pix, cartão ou boleto</span>
        </div>

      </div>
    </section>
  );
};

