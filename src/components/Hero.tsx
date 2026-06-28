import React from 'react';

interface HeroProps {
  onJoinClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onJoinClick }) => {
  return (
    <main className="flex-1 flex flex-col justify-center items-center px-6 py-20 text-center max-w-5xl mx-auto space-y-8 relative overflow-visible select-none">
      
      {/* Absolute Background Layer for Pingo Vector Mascot */}
      <div className="absolute inset-0 flex items-center justify-center -z-10 opacity-10 pointer-events-none transform -translate-y-4">
        <img 
          src="../../public/pingo.png" 
          alt="Pingo Mascot Background" 
          className="w-full max-w-xl object-contain"
        />
      </div>

      {/* Hero Badge Tag */}
      <div className="inline-block bg-[#00FFCC] border-2 border-black px-3 py-1 font-black text-xs uppercase tracking-widest shadow-[3px_3px_0px_0px_#000000]">
        🚀 Dropping in 2026
      </div>

      {/* Main Massive Heavy Headers */}
      <h1 className="text-5xl md:text-8xl font-black tracking-tight leading-none uppercase relative z-10">
        YOUR MONEY. <br />
        <span className="bg-[#FFDE4D] px-4 py-1 inline-block border-2 border-black transform -rotate-1 mt-2 shadow-[4px_4px_0px_0px_#000000]">
          YOUR FIRST CARD.
        </span>
      </h1>

      {/* High Empathy Subtext Paragraph */}
      <p className="text-lg md:text-2xl font-bold text-stone-700 max-w-2xl mx-auto leading-relaxed relative z-10">
        Pakistan's first financial ecosystem designed exclusively to give
        unbanked teens autonomy, while handing parents baseline structural
        guardrails.
      </p>

      {/* Interactive Action Canvas Trigger */}
      <div className="pt-4 relative z-10">
        <button
          onClick={onJoinClick}
          className="bg-[#00FFCC] text-black font-black uppercase text-lg md:text-xl px-10 py-5 border-2 border-black shadow-[6px_6px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_0px_#000000] active:translate-x-[6px] active:translate-y-[6px] active:shadow-none transition-all tracking-wide"
        >
          Join Pingo's Herd →
        </button>
      </div>

    </main>
  );
};