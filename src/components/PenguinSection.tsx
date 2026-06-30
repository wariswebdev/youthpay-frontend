import React from 'react';

interface PenguinSectionProps {
  onJoinClick: () => void;
}

export const PenguinSection: React.FC<PenguinSectionProps> = ({ onJoinClick }) => {
  return (
    <section className="w-full bg-cyan-200 border-b-4 border-black py-20 px-6 lg:px-12 relative overflow-hidden">
      {/* Decorative dot grid */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle, #000 2px, transparent 2px)', backgroundSize: '24px 24px' }}
      />

      <div className="max-w-5xl mx-auto text-center relative z-10 space-y-8">

        {/* Eyebrow */}
        <div className="inline-block">
          <span className="bg-black text-yellow-300 px-4 py-2 border-2 border-yellow-300 shadow-[4px_4px_0px_0px_rgba(253,224,71,1)]">
            <span className="type-eyebrow text-yellow-300">Are You The First Penguin?</span>
          </span>
        </div>

        {/* H2 + Body */}
        <div className="space-y-4 max-w-3xl mx-auto">
          <h2 className="type-h2 text-black">The first penguin dives first. The rest follow.</h2>
          <p className="type-body text-stone-900 max-w-2xl mx-auto">
            In nature, the first penguin takes the risk and jumps into uncharted water — proving it's safe for the rest of the colony. We're building the first real card for Pakistan's teenagers. We need our first penguins.
          </p>
        </div>

        {/* CTA */}
        <div className="pt-4 max-w-md mx-auto">
          <button
            onClick={onJoinClick}
            className="type-btn w-full bg-yellow-300 hover:bg-yellow-400 text-black py-5 px-8 border-4 border-black transition-all active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] group flex items-center justify-center gap-3 text-base"
          >
            <span>Claim Your Spot</span>
            <span className="transform group-hover:translate-x-1 transition-transform inline-block">➔</span>
          </button>

          <p className="type-eyebrow text-stone-800 mt-4">Spots are capped. First come, first carded.</p>
        </div>

      </div>
    </section>
  );
};
