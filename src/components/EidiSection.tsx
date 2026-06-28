import React from 'react';
import { MobileFrame } from './MobileFrame';

export const EidiSection: React.FC = () => {
  return (
    <section className="w-full bg-amber-50 border-b-4 border-black py-16 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Side: Eidi Copy/Content Column Breakdown */}
        <div className="lg:col-span-7 space-y-8 order-2 lg:order-1">
          <div className="space-y-3">
            <span className="bg-purple-300 text-black border-2 border-black font-black text-xs uppercase px-3 py-1 inline-block shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              Digital Eidi Mode
            </span>
            <h2 className="text-4xl lg:text-5xl font-black text-black uppercase tracking-tight">
              Eidi, sent with actual love. Not an IBAN string.
            </h2>
          </div>

          <div className="space-y-6">
            
            {/* Feature 01 */}
            <div className="border-2 border-black p-5 bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="flex items-start gap-4">
                <span className="font-black text-2xl text-black bg-yellow-300 border-2 border-black w-10 h-10 flex items-center justify-center shrink-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  ★
                </span>
                <div>
                  <h3 className="font-black text-lg text-black uppercase">
                    Ditch the white envelope.
                  </h3>
                  <p className="text-stone-700 font-medium text-sm mt-1 leading-relaxed">
                    Chacha, Taya, or Nani can generate a custom, secure Eidi Link from WhatsApp in seconds. No complicated account routing required on their end.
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
                  <h3 className="font-black text-lg text-black uppercase">
                    Custom digital greeting envelopes.
                  </h3>
                  <p className="text-stone-700 font-medium text-sm mt-1 leading-relaxed">
                    When she unlocks the link, it opens a beautifully raw digital envelope with custom prayers, audio notes, or localized animated cards from family.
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
                  <h3 className="font-black text-lg text-black uppercase">
                    Straight to her vault.
                  </h3>
                  <p className="text-stone-700 font-medium text-sm mt-1 leading-relaxed">
                    Funds hit her YouthPay balance instantly, automatically safely set aside toward her active savings challenges or ready to spend securely.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Right Side: Empty Mobile Device Viewport Mockup Column Frame */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2">
          <MobileFrame />
        </div>

      </div>
    </section>
  );
};