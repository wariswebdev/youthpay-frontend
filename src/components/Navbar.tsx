import React from 'react';

interface NavbarProps {
  onJoinClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onJoinClick }) => {
  return (
    <nav className="w-full bg-white border-b-3 border-black px-6 py-4 flex justify-between items-center z-10">
      <div className="flex items-center space-x-2">
        <div className="w-8 h-8 bg-[#00FFCC] border-2 border-black flex items-center justify-center font-black text-sm shadow-[2px_2px_0px_0px_#000000]">
          YP
        </div>
        <span className="type-eyebrow text-xl tracking-tight">YouthPay</span>
      </div>

      <div className="hidden md:flex items-center space-x-8">
        <a href="#about" className="type-eyebrow hover:underline decoration-2 underline-offset-4">
          Pingo's Story
        </a>
        <a href="#features" className="type-eyebrow hover:underline decoration-2 underline-offset-4">
          The App
        </a>
        <a href="#parents" className="type-eyebrow hover:underline decoration-2 underline-offset-4">
          For Parents
        </a>
      </div>

      <button
        onClick={onJoinClick}
        className="bg-[#FFDE4D] border-2 border-black px-4 py-2 type-btn brutal-btn-active shadow-[3px_3px_0px_0px_#000000]"
      >
        Claim Your Spot
      </button>
    </nav>
  );
};
