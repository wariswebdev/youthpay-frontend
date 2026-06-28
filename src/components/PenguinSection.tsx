import React from 'react';

interface PenguinSectionProps {
  onJoinClick: () => void;
}

export const PenguinSection: React.FC<PenguinSectionProps> = ({ onJoinClick }) => {
  return (
    <section className="w-full bg-cyan-200 border-b-4 border-black py-20 px-6 lg:px-12 relative overflow-hidden">
      {/* Decorative Neo-Brutalist Grid Lines for texture */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle, #000 2px, transparent 2px)', backgroundSize: '24px 24px' }} />

      <div className="max-w-5xl mx-auto text-center relative z-10 space-y-8">
        
        {/* Core Concept Badge */}
        <div className="inline-block">
          <span className="bg-black text-yellow-300 font-black text-sm uppercase tracking-widest px-4 py-2 border-2 border-yellow-300 shadow-[4px_4px_0px_0px_rgba(253,224,71,1)]">
            Are You The First Penguin?
          </span>
        </div>

        {/* Narrative Heading */}
        <div className="space-y-4 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-black text-black uppercase tracking-tight leading-none">
            The first penguin dives first. The rest follow.
          </h2>
          <p className="text-stone-900 font-bold text-md md:text-lg max-w-2xl mx-auto leading-relaxed">
            In nature, the first penguin takes the risk to jump into unchartered waters, proving it&apos;s safe for the entire colony. We are building the future of financial freedom for Pakistan&apos;s Gen Z daughters—and we need our first penguins.
          </p>
        </div>

        {/* Interactive Action Block */}
        <div className="pt-4 max-w-md mx-auto">
          <button
            onClick={onJoinClick}
            className="w-full bg-yellow-300 hover:bg-yellow-400 text-black font-black text-xl uppercase py-5 px-8 border-4 border-black transition-all active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] tracking-wide group flex items-center justify-center gap-3"
          >
            <span>Claim Beta Access Now</span>
            <span className="transform group-hover:translate-x-1 transition-transform inline-block">
              ➔
            </span>
          </button>
          
          <p className="text-xs font-black text-stone-800 uppercase tracking-wider mt-4">
            ⚡ Secure your spot • Spots are strictly capped
          </p>
        </div>

      </div>
    </section>
  );
};