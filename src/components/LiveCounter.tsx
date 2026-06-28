import { useState, useEffect } from 'react';

export const LiveCounter = () => {
  // Target raw state numbers representing your exact real benchmarks
  const [targetSignups, setTargetSignups] = useState(2412);
  // Display count that catches up smoothly to the target count
  const [displaySignups, setDisplaySignups] = useState(2400);

  // 1. Target Increment Ticker: Mimics random user sign-ups over time
  useEffect(() => {
    const targetInterval = setInterval(() => {
      const randomGrowth = Math.floor(Math.random() * 2) + 1;
      setTargetSignups((prev) => prev + randomGrowth);
    }, 4000);

    return () => clearInterval(targetInterval);
  }, []);

  // 2. Smooth Rolling Interpolation Animation Loop: Runs at ~60fps (every 16ms)
  useEffect(() => {
    const animationLoop = setInterval(() => {
      if (displaySignups < targetSignups) {
        const remainingDistance = targetSignups - displaySignups;
        
        // Dynamic step scaling: moves faster if further away, minimum increment of 1
        const incrementalStep = Math.max(1, Math.ceil(remainingDistance * 0.12));
        
        setDisplaySignups((prev) => Math.min(targetSignups, prev + incrementalStep));
      }
    }, 16);

    return () => clearInterval(animationLoop);
  }, [displaySignups, targetSignups]);

  return (
    <div className="w-full max-w-2xl mx-auto px-6 my-10 flex justify-center">
      {/* Centered, Over-Sized Traditional Neo-Brutalist Card Component Container */}
      <div className="w-full bg-[#FFDE4D] border-3 border-black p-8 md:p-12 shadow-[8px_8px_0px_0px_#000000] rounded-none text-center flex flex-col items-center justify-center transform transition-transform hover:-translate-y-1">
        
        {/* Upper Accent Callout */}
        <span className="text-xs md:text-sm font-black uppercase tracking-widest text-black bg-white border-2 border-black px-3 py-1 mb-4 shadow-[2px_2px_0px_0px_#000000]">
          Pioneers Enrolled
        </span>

        {/* Massive Dynamic Rolling Ticker Sequence Box */}
        <div className="flex items-center justify-center space-x-1 font-mono font-black text-5xl md:text-7xl tracking-tighter text-black select-none my-2">
          {Math.floor(displaySignups)
            .toLocaleString()
            .split('')
            .map((char, index) => (
              <span 
                key={index} 
                className="inline-block bg-white border-2 border-black px-2 py-1 shadow-[3px_3px_0px_0px_#000000] transition-all duration-100"
              >
                {char}
              </span>
            ))}
        </div>

        {/* Live Validation Anchor Badge */}
        <div className="flex items-center space-x-2 mt-4 text-xs md:text-sm font-black uppercase tracking-wider text-stone-800">
          <span className="inline-block w-2.5 h-2.5 bg-red-500 border border-black rounded-full animate-ping" />
          <span>LIVE</span>
        </div>

      </div>
    </div>
  );
};