import React from 'react';

export const PingoStory: React.FC = () => {
  return (
    <section id="about" className="w-full max-w-5xl mx-auto px-4 md:px-6 py-20 space-y-24 selection:bg-[#FFDE4D] relative overflow-visible">
      

      {/* 1. ORIGINAL BRAND MANIFESTO STRUCTURE: The Legend of Pingo Card */}
      <div className="relative z-10 bg-white border-3 border-black p-6 md:p-12 shadow-[8px_8px_0px_0px_#000000]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Narrative Cluster */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-block bg-[#FFDE4D] border-2 border-black px-3 py-1 text-xs font-black uppercase tracking-wider shadow-[2px_2px_0px_0px_#000000]">
              The Pingo Story
            </div>
            
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight leading-none text-black">
              ONE PENGUIN LEFT THE HERD.
            </h2>
            
            <p className="text-stone-800 font-bold leading-relaxed text-base md:text-lg">
              Scientists once found a lone penguin thousands of miles from its colony — climbing alone into the frozen mountains. The entire world called it lost.
            </p>
            
            <div className="bg-[#00FFCC] p-5 border-3 border-black shadow-[4px_4px_0px_0px_#000000] transform -rotate-0.5">
              <p className="font-black text-black text-base md:text-lg italic leading-snug">
                "It wasn't lost. It was the first one willing to find out what was on the other side of the mountain."
              </p>
            </div>
            
            <div className="pt-2 text-xs font-black text-stone-500 uppercase tracking-widest">
              — PINGO · YouthPay's Pioneer Mascot
            </div>
          </div>
          
          {/* Right Profile Context Node (Hania Persona Card) */}
          <div className="lg:col-span-5 bg-[#FBF9F4] border-3 border-black p-6 relative shadow-[4px_4px_0px_0px_#000000] lg:mt-12">
            <div className="absolute -top-3 right-4 bg-black text-white px-3 py-1 border border-black font-mono text-[9px] font-black uppercase tracking-widest">
              Pioneer Ledger Sync
            </div>
            
            <div className="space-y-4 pt-2">
              <h4 className="font-black text-xl uppercase tracking-tight text-black flex items-center space-x-2">
                <span className="w-3 h-3 bg-[#FFDE4D] border-2 border-black rounded-full" />
                <span>Hania, 17 · Karachi</span>
              </h4>
              
              <p className="text-sm font-bold text-stone-700 leading-relaxed">
                Rs. 7,000 a month. Doctor parents who are still figuring it out. A hundred dreams she's already started chasing with or without a card.
              </p>
              
              <div className="border-2 border-black bg-white p-4 shadow-[2px_2px_0px_0px_#000000] transform rotate-0.5">
                <p className="text-xs font-black text-black uppercase leading-tight italic text-center">
                  "YouthPay is for every Pakistani teen who was told to wait. You don't have to wait anymore."
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* 2. THE APP / PROBLEM MATRIX OVERVIEW */}
      <div className="relative z-10 space-y-12">
        <div className="text-center space-y-3">
          <div className="inline-block bg-black text-white text-xs font-mono px-3 py-1 uppercase tracking-widest">
            Product Framework
          </div>
          <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tight max-w-3xl mx-auto leading-none">
            DESIGNED FOR HOW SHE ACTUALLY LIVES
          </h3>
          <p className="text-sm md:text-base font-bold text-stone-600 max-w-xl mx-auto">
            Traditional banking treats unbanked minors as high-risk attachments. We treat them as active stakeholders.
          </p>
        </div>

        {/* Feature Grid Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Pillar 1: Balance Clarity */}
          <div className="bg-[#00FFCC] border-3 border-black p-6 shadow-[6px_6px_0px_0px_#000000] flex flex-col justify-between transform hover:-translate-y-1 transition-transform duration-200">
            <div>
              <div className="font-mono font-black text-2xl mb-4 bg-white border-2 border-black w-12 h-12 flex items-center justify-center shadow-[2px_2px_0px_0px_#000000]">
                01
              </div>
              <h4 className="font-black text-xl uppercase tracking-tight mb-2 text-black">
                Balance in 0.2 seconds
              </h4>
              <p className="text-xs font-bold text-stone-900 leading-relaxed">
                She sees exactly what she has the moment she opens the app. No complex authentication or endless loads to read a basic pocket statement during swift cafeteria rush hours.
              </p>
            </div>
            <div className="border-t-2 border-black/30 pt-3 mt-6 text-[11px] font-black uppercase text-stone-800 tracking-wider flex items-center justify-between">
              <span>⚡ Frictionless Statement</span>
              <span>Active</span>
            </div>
          </div>

          {/* Pillar 2: Goal Tracking Jars */}
          <div className="bg-[#FFDE4D] border-3 border-black p-6 shadow-[6px_6px_0px_0px_#000000] flex flex-col justify-between transform hover:-translate-y-1 transition-transform duration-200">
            <div>
              <div className="font-mono font-black text-2xl mb-4 bg-white border-2 border-black w-12 h-12 flex items-center justify-center shadow-[2px_2px_0px_0px_#000000]">
                02
              </div>
              <h4 className="font-black text-xl uppercase tracking-tight mb-2 text-black">
                She names it. She owns it.
              </h4>
              <p className="text-xs font-bold text-stone-900 leading-relaxed">
                Not a sterile "Savings Goal 1." Her specific goals, in her exact words ("Xander's Pasta Dinner", "Volleyball Shoes"). Each top-up fills the interactive jar. Financial literacy disguised as pure joy.
              </p>
            </div>
            <div className="border-t-2 border-black/30 pt-3 mt-6 text-[11px] font-black uppercase text-stone-800 tracking-wider flex items-center justify-between">
              <span>🎯 Custom Savings Vaults</span>
              <span>Active</span>
            </div>
          </div>

          {/* Pillar 3: Trust Guardrails */}
          <div className="bg-white border-3 border-black p-6 shadow-[6px_6px_0px_0px_#000000] flex flex-col justify-between transform hover:-translate-y-1 transition-transform duration-200">
            <div>
              <div className="font-mono font-black text-2xl mb-4 bg-black text-white border-2 border-black w-12 h-12 flex items-center justify-center shadow-[2px_2px_0px_0px_#222]">
                03
              </div>
              <h4 className="font-black text-xl uppercase tracking-tight mb-2 text-black">
                Guardrails, Not Chains
              </h4>
              <p className="text-xs font-bold text-stone-700 leading-relaxed">
                Parents see transparent context. Category spending limits and soft warning thresholds alert her before restrictions hit—preserving teen dignity while reinforcing mutual parent-child trust boundaries.
              </p>
            </div>
            <div className="border-t-2 border-black/20 pt-3 mt-6 text-[11px] font-black uppercase text-stone-500 tracking-wider flex items-center justify-between">
              <span>🛡️ Adaptive Trust Matrix</span>
              <span>Active</span>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
};