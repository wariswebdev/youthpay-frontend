import React, { useState, useEffect } from 'react';

interface FloatingNavbarProps {
  onJoinClick: () => void;
}

export const FloatingNavbar: React.FC<FloatingNavbarProps> = ({ onJoinClick }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 120) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div 
      className={`fixed top-4 left-0 right-0 z-50 flex justify-center transition-all duration-300 transform ${
        isVisible ? 'translate-y-0 opacity-100' : '-translate-y-16 opacity-0 pointer-events-none'
      }`}
    >
      <div className="bg-white border-3 border-black px-4 py-2.5 flex items-center space-x-6 shadow-[4px_4px_0px_0px_#000000] rounded-none">
        <div className="w-6 h-6 bg-[#00FFCC] border-2 border-black flex items-center justify-center font-black text-xs shadow-[1px_1px_0px_0px_#000000]">
          Y
        </div>
        
        <div className="hidden sm:flex items-center space-x-6 font-black uppercase text-xs">
          <a href="#about" className="hover:text-stone-600">Story</a>
          <a href="#features" className="hover:text-stone-600">App</a>
          <a href="#parents" className="hover:text-stone-600">Parents</a>
        </div>

        <button 
          onClick={onJoinClick}
          className="bg-[#FFDE4D] border-2 border-black px-3 py-1 text-xs font-black uppercase brutal-btn-active shadow-[2px_2px_0px_0px_#000000]"
        >
          Claim Access
        </button>
      </div>
    </div>
  );
};