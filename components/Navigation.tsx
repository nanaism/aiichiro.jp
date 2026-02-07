import React from 'react';
import { SECTION_IDS } from '../constants';

export const Navigation: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 py-4 md:px-12 mix-blend-difference text-white">
      <div className="text-sm font-bold tracking-widest uppercase font-serif">
        <a href="#" className="hover:opacity-60 transition-opacity">aiichiro.jp</a>
      </div>
      <div className="flex space-x-6 md:space-x-10 items-center">
        <a href={`#${SECTION_IDS.PAIN}`} className="text-[10px] font-bold uppercase tracking-[0.2em] hover:text-[#FFCC00] transition-colors hidden md:block">About</a>
        <a href={`#${SECTION_IDS.SOLUTION}`} className="text-[10px] font-bold uppercase tracking-[0.2em] hover:text-[#FFCC00] transition-colors hidden md:block">Skills</a>
        <a 
            href={`#${SECTION_IDS.CONTACT}`} 
            className="text-[10px] font-bold bg-white text-black px-4 py-2 hover:bg-[#FFCC00] transition-colors uppercase tracking-widest"
        >
          Contact
        </a>
      </div>
    </nav>
  );
};