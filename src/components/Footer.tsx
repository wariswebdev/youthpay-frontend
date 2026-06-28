import React from 'react';

interface FooterProps {
  onOpenModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenModal }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-black text-white py-12 px-6 lg:px-12 border-t-4 border-black">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Top Row: Brand & Instant CTA */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-8 border-b border-stone-800">
          <div>
            <span className="text-3xl font-black tracking-tighter uppercase text-yellow-300">
              YouthPay<span className="text-white">.</span>
            </span>
            <p className="text-stone-400 font-bold text-sm mt-1 max-w-sm">
              Financial independence and literacy tailored explicitly for Pakistan&apos;s Gen Z daughters.
            </p>
          </div>
          
          <button
            onClick={onOpenModal}
            className="bg-purple-400 hover:bg-purple-500 text-black font-black text-sm uppercase px-5 py-3 border-2 border-white shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] transition-all active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]"
          >
            Join The Waitlist ➔
          </button>
        </div>

        {/* Middle Row: Links Grid & Regulatory Disclosures */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Regulatory Sandbox Disclaimer Box */}
          <div className="md:col-span-7 bg-stone-900 border-2 border-stone-800 p-5 space-y-2">
            <span className="bg-stone-800 text-stone-300 text-[10px] font-black uppercase tracking-wider px-2 py-0.5 inline-block">
              Regulatory Context &amp; Compliance
            </span>
            <p className="text-xs text-stone-400 leading-relaxed font-medium">
              YouthPay is a financial technology platform, not a licensed commercial bank or EMI. Wallets, stored balances, card issuance, and payments infrastructure are powered securely through partnerships with State Bank of Pakistan (SBP) licensed Electronic Money Institutions (EMIs). Funds are held in escrow under strict central bank regulatory mandates.
            </p>
          </div>

          {/* Quick Informational Navigation Links */}
          <div className="md:col-span-5 grid grid-cols-2 gap-4 text-sm font-bold uppercase tracking-wider">
            <div className="flex flex-col space-y-2">
              <span className="text-xs text-stone-500 font-black tracking-widest block mb-1">Company</span>
              <a href="#about" className="text-stone-300 hover:text-yellow-300 transition-colors w-fit">About</a>
              <a href="#features" className="text-stone-300 hover:text-yellow-300 transition-colors w-fit">Features</a>
              <span onClick={onOpenModal} className="text-stone-300 hover:text-yellow-300 transition-colors w-fit cursor-pointer">Beta Access</span>
            </div>
            <div className="flex flex-col space-y-2">
              <span className="text-xs text-stone-500 font-black tracking-widest block mb-1">Legal</span>
              <a href="#privacy" className="text-stone-400 hover:text-stone-200 text-xs transition-colors w-fit normal-case font-medium">Privacy Policy</a>
              <a href="#terms" className="text-stone-400 hover:text-stone-200 text-xs transition-colors w-fit normal-case font-medium">Terms of Service</a>
            </div>
          </div>

        </div>

        {/* Bottom Row: Footnote Copyright Metadata */}
        <div className="pt-6 border-t border-stone-900 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-bold text-stone-500 uppercase tracking-widest">
          <div>
            &copy; {currentYear} YouthPay. All Rights Reserved.
          </div>
          <div className="flex items-center gap-2 text-stone-400">
            <span>Made with intentionally raw code in Pakistan</span>
            <span className="text-red-500">🇵🇰</span>
          </div>
        </div>

      </div>
    </footer>
  );
};