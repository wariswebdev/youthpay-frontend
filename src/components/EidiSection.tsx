import React from 'react';
import { MobileFrame } from './MobileFrame';

export const EidiSection: React.FC = () => {
  return (
    <section className="w-full bg-amber-50 border-b-4 border-black py-16 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

        {/* Left: Copy */}
        <div className="lg:col-span-7 space-y-8 order-2 lg:order-1">
          <div className="space-y-3">
            <span className="bg-purple-300 text-black border-2 border-black px-3 py-1 inline-block shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <span className="type-eyebrow">DIGITAL EIDI MODE</span>
            </span>
            <h2 className="type-h2 text-black">EIDI, SENT WITH LOVE. NOT AN IBAN STRING.</h2>
          </div>

          <div className="space-y-6">

            {/* Feature 01 */}
            <div className="border-2 border-black p-5 bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="flex items-start gap-4">
                <span className="font-black text-2xl text-black bg-yellow-300 border-2 border-black w-10 h-10 flex items-center justify-center shrink-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  ★
                </span>
                <div>
                  <h3 className="type-h3 text-black">DITCH THE WHITE ENVELOPE.</h3>
                  <p className="type-body text-stone-700 text-sm mt-1">
                    Chacha, Taya, or Nani can send a secure Eidi link straight from WhatsApp. No account numbers, no routing, no awkward cash handoff.
                  </p>
                </div>
              </div>
            </div>

            {/* Feature 02 */}
            <div className="border-2 border-black p-5 bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="flex items-start gap-4">
                <span className="font-black text-2xl text-black bg-orange-300 border-2 border-black w-10 h-10 flex items-center justify-center shrink-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  ✉
                </span>
                <div>
                  <h3 className="type-h3 text-black">ENVELOPES THAT ACTUALLY FEEL LIKE THEM.</h3>
                  <p className="type-body text-stone-700 text-sm mt-1">
                    A prayer, a voice note, a sticker pack — wrapped around the gift, not just a bank notification.
                  </p>
                </div>
              </div>
            </div>

            {/* Feature 03 */}
            <div className="border-2 border-black p-5 bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="flex items-start gap-4">
                <span className="font-black text-2xl text-black bg-pink-300 border-2 border-black w-10 h-10 flex items-center justify-center shrink-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  ♥
                </span>
                <div>
                  <h3 className="type-h3 text-black">STRAIGHT TO YOUR VAULT.</h3>
                  <p className="type-body text-stone-700 text-sm mt-1">
                    Funds land in your balance instantly. Spend it, or tuck it into a savings goal — your call.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Right: Mobile Mockup */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2">
          <MobileFrame />
        </div>

      </div>
    </section>
  );
};
