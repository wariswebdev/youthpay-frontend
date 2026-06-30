import React from 'react';
import { MobileFrame } from './MobileFrame';

export const AppSection: React.FC = () => {
  return (
    <section className="w-full bg-white border-b-4 border-black py-16 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

        {/* Left: Mobile Mockup */}
        <div className="lg:col-span-5 flex justify-center lg:justify-start">
          <MobileFrame />
        </div>

        {/* Right: Copy */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-3">
            <span className="bg-yellow-300 text-black border-2 border-black px-3 py-1 inline-block shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <span className="type-eyebrow">The App Coming Soon</span>
            </span>
            <h2 className="type-h2 text-black">BUILT FOR HOW YOU ACTUALLY SPEND.</h2>
          </div>

          <div className="space-y-6">

            {/* Feature 01 */}
            <div className="border-2 border-black p-5 bg-stone-50 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="flex items-start gap-4">
                <span className="font-black text-2xl text-black bg-purple-300 border-2 border-black w-10 h-10 flex items-center justify-center shrink-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  01
                </span>
                <div>
                  <h3 className="type-h3 text-black">Balance in 0.2 seconds.</h3>
                  <p className="type-body text-stone-700 text-sm mt-1">
                    She sees exactly what she has the moment she opens the app. No login maze. Her money, front and center, always.
                  </p>
                </div>
              </div>
            </div>

            {/* Feature 02 */}
            <div className="border-2 border-black p-5 bg-stone-50 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="flex items-start gap-4">
                <span className="font-black text-2xl text-black bg-cyan-300 border-2 border-black w-10 h-10 flex items-center justify-center shrink-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  02
                </span>
                <div>
                  <h3 className="type-h3 text-black">Merchant names. Not codes.</h3>
                  <p className="type-body text-stone-700 text-sm mt-1">
                    &ldquo;Loop Coffee&rdquo; not &ldquo;TXN-204981-PK.&rdquo; Every transaction in plain language — Urdu or English, her choice.
                  </p>
                </div>
              </div>
            </div>

            {/* Feature 03 */}
            <div className="border-2 border-black p-5 bg-stone-50 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="flex items-start gap-4">
                <span className="font-black text-2xl text-black bg-emerald-300 border-2 border-black w-10 h-10 flex items-center justify-center shrink-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  03
                </span>
                <div>
                  <h3 className="type-h3 text-black">AI that actually teaches.</h3>
                  <p className="type-body text-stone-700 text-sm mt-1">
                    Financial literacy baked into every goal, every top-up. Partnered with SBP licensed EMIs to make sure your money stays secure in the vault. She learns by doing.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
