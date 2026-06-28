import React from 'react';

export const MobileFrame: React.FC = () => {
  return (
    <div className="w-full max-w-[360px] mx-auto lg:mx-0 aspect-[9/19] bg-stone-100 border-4 border-black rounded-[36px] shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden flex flex-col items-center justify-center p-6">
      {/* Physical Device Top Speaker Earphone Notch Bar */}
      <div className="absolute top-3 w-32 h-5 bg-black rounded-full flex items-center justify-between px-4">
        <div className="w-2 h-2 bg-stone-800 rounded-full" />
        <div className="w-12 h-1 bg-stone-800 rounded-full" />
      </div>

      {/* Canvas Placeholder Context Area */}
      <div className="text-center space-y-2">
        <p className="font-black text-xl uppercase tracking-wider text-black">
          App Mockup
        </p>
        <p className="text-xs font-bold text-stone-500 uppercase">
          [ Empty Canvas Placeholder ]
        </p>
      </div>

      {/* Physical Device Bottom Software Home Button Bar Indicator */}
      <div className="absolute bottom-2 w-28 h-1 bg-black rounded-full" />
    </div>
  );
};