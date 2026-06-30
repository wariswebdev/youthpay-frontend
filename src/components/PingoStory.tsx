import React from 'react';

export const PingoStory: React.FC = () => {
  return (
    <section id="about" className="w-full max-w-5xl mx-auto px-4 md:px-6 py-20 space-y-24 selection:bg-[#FFDE4D] relative overflow-visible">

      {/* 1. Brand Manifesto: The Legend of Pingo */}
      <div className="relative z-10 bg-white border-3 border-black p-6 md:p-12 shadow-[8px_8px_0px_0px_#000000]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Narrative Cluster */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-block bg-[#FFDE4D] border-2 border-black px-3 py-1 shadow-[2px_2px_0px_0px_#000000]">
              <span className="type-eyebrow">THE PINGO STORY</span>
            </div>

            <h2 className="type-h2 text-black">ONE PENGUIN LEFT THE COLONY.</h2>

            <p className="type-body text-stone-800">
              Scientists once found a lone penguin thousands of miles from home, climbing alone into the mountains. Everyone assumed it was lost.
            </p>

            <div className="bg-[#00FFCC] p-5 border-3 border-black shadow-[4px_4px_0px_0px_#000000]">
              <p className="type-quote text-black">
                "It wasn't lost. It was the first one willing to find out what was on the other side of the mountain."
              </p>
            </div>

            <div className="pt-2">
              <span className="type-eyebrow text-stone-500">— PINGO · YouthPay's Pioneer Mascot</span>
            </div>
          </div>

          {/* Right: Pioneer Profile Card */}
          <div className="lg:col-span-5 bg-[#FBF9F4] border-3 border-black p-6 relative shadow-[4px_4px_0px_0px_#000000] lg:mt-12">
            <div className="absolute -top-3 right-4 bg-black text-white px-3 py-1 border border-black font-mono text-[9px] font-black uppercase tracking-widest">
              Pioneer Ledger Sync
            </div>

            <div className="space-y-4 pt-2">
              <h4 className="type-h3 text-black flex items-center gap-2">
                <span className="w-3 h-3 bg-[#FFDE4D] border-2 border-black rounded-full shrink-0" />
                FIRST PENGUIN PROFILE: DANIYAL, 16 · LAHORE
              </h4>

              <p className="type-body text-stone-700 text-sm">
                Rs. 4,000 from weekend tutoring. Saving for a laptop without having to ask twice.
              </p>

              <div className="border-2 border-black bg-white p-4 shadow-[2px_2px_0px_0px_#000000]">
                <p className="type-quote text-black text-xs text-center">
                  "YouthPay is for every Pakistani teen who was told to wait. You don't have to wait anymore."
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* 2. Product Framework Overview */}
      <div className="relative z-10 space-y-12">
        <div className="text-center space-y-3">
          <div className="inline-block bg-black text-white px-3 py-1">
            <span className="type-eyebrow text-white">Product Framework</span>
          </div>
          <h3 className="type-h2 text-black max-w-3xl mx-auto">BUILT FOR HOW YOU ACTUALLY SPEND.</h3>
          <p className="type-body text-stone-600 max-w-xl mx-auto">Most banks treat under-18 like a liability. We don't.</p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Pillar 1 */}
          <div className="bg-[#00FFCC] border-3 border-black p-6 shadow-[6px_6px_0px_0px_#000000] flex flex-col justify-between transform hover:-translate-y-1 transition-transform duration-200">
            <div>
              <div className="font-mono font-black text-2xl mb-4 bg-white border-2 border-black w-12 h-12 flex items-center justify-center shadow-[2px_2px_0px_0px_#000000]">
                01
              </div>
              <h4 className="type-h3 text-black mb-2">INSTANT BALANCE</h4>
              <p className="type-body text-stone-900 text-xs">
                Your balance loads before your thumb's off the screen. No login maze between you and your own money.
              </p>
            </div>
            <div className="border-t-2 border-black/30 pt-3 mt-6 flex items-center justify-between">
              <span className="type-eyebrow text-stone-800">SEE IT INSTANTLY.</span>
              <span className="type-eyebrow text-stone-800">Active</span>
            </div>
          </div>

          {/* Pillar 2 */}
          <div className="bg-[#FFDE4D] border-3 border-black p-6 shadow-[6px_6px_0px_0px_#000000] flex flex-col justify-between transform hover:-translate-y-1 transition-transform duration-200">
            <div>
              <div className="font-mono font-black text-2xl mb-4 bg-white border-2 border-black w-12 h-12 flex items-center justify-center shadow-[2px_2px_0px_0px_#000000]">
                02
              </div>
              <h4 className="type-h3 text-black mb-2">PLAIN LANGUAGE</h4>
              <p className="type-body text-stone-900 text-xs">
                "Loop Coffee," not "TXN-204981-PK." Every transaction in plain Urdu or English. Your call.
              </p>
            </div>
            <div className="border-t-2 border-black/30 pt-3 mt-6 flex items-center justify-between">
              <span className="type-eyebrow text-stone-800">REAL NAMES, NOT CODES.</span>
              <span className="type-eyebrow text-stone-800">Active</span>
            </div>
          </div>

          {/* Pillar 3 */}
          <div className="bg-white border-3 border-black p-6 shadow-[6px_6px_0px_0px_#000000] flex flex-col justify-between transform hover:-translate-y-1 transition-transform duration-200">
            <div>
              <div className="font-mono font-black text-2xl mb-4 bg-black text-white border-2 border-black w-12 h-12 flex items-center justify-center shadow-[2px_2px_0px_0px_#222]">
                03
              </div>
              <h4 className="type-h3 text-black mb-2">PARENT VISIBILITY</h4>
              <p className="type-body text-stone-700 text-xs">
                Parents see spending limits and alerts before anything gets blocked. You get room to actually use your own money.
              </p>
            </div>
            <div className="border-t-2 border-black/20 pt-3 mt-6 flex items-center justify-between">
              <span className="type-eyebrow text-stone-500">GUARDRAILS, NOT CHAINS.</span>
              <span className="type-eyebrow text-stone-500">Active</span>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
};
