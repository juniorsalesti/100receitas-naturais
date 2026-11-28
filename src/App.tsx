/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { WhatYouReceive } from './components/WhatYouReceive';
import { Testimonials } from './components/Testimonials';
import { OfferSection } from './components/OfferSection';
import { Guarantee } from './components/Guarantee';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { StickyBottomBar } from './components/StickyBottomBar';
import { PurchaseNotification } from './components/PurchaseNotification';

export default function App() {
  useEffect(() => {
    // Scroll reveal with fail-safe support for In-App Browsers (Instagram/FB/TikTok)
    const elements = document.querySelectorAll('.reveal-on-scroll');

    if (typeof window !== 'undefined' && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('reveal-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.05,
          rootMargin: '100px 0px 100px 0px',
        }
      );

      elements.forEach((el) => observer.observe(el));

      // Fail-safe: Ensure all elements become visible after max 600ms even if observer fails
      const safetyTimer = setTimeout(() => {
        elements.forEach((el) => {
          el.classList.add('reveal-visible');
        });
      }, 600);

      return () => {
        clearTimeout(safetyTimer);
        elements.forEach((el) => observer.unobserve(el));
      };
    } else {
      // Direct fallback if IntersectionObserver is unavailable
      elements.forEach((el) => el.classList.add('reveal-visible'));
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-[#F6F1E4] text-[#20261F] overflow-x-hidden selection:bg-[#B23A2E] selection:text-white">
      {/* Background SVG Grain Overlay */}
      <div className="grain-overlay" aria-hidden="true" />

      {/* Header */}
      <Header />

      <main>
        {/* 1. HEADLINE */}
        <Hero />

        {/* 2. O QUE VAI RECEBER */}
        <div className="reveal-on-scroll reveal-init">
          <WhatYouReceive />
        </div>

        {/* 3. DEPOIMENTOS */}
        <div className="reveal-on-scroll reveal-init">
          <Testimonials />
        </div>

        {/* 4. OFERTA */}
        <OfferSection />

        {/* 5. GARANTIA */}
        <div className="reveal-on-scroll reveal-init">
          <Guarantee />
        </div>

        {/* 6. PERGUNTAS FREQUENTES */}
        <div className="reveal-on-scroll reveal-init">
          <FAQ />
        </div>
      </main>

      {/* Footer */}
      <Footer />

      {/* Sticky Bottom Bar */}
      <StickyBottomBar />

      {/* Live Purchase Social Proof Notification */}
      <PurchaseNotification />
    </div>
  );
}
