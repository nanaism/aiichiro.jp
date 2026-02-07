import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 bg-[#111] text-white py-20 border-t-4 border-[#FFCC00]">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-start md:items-end">
        <div>
          <h2 className="text-3xl font-bold mb-2 tracking-tighter">aiichiro.jp</h2>
          <p className="text-gray-500 text-xs tracking-widest uppercase">
            Web Engineer based in Hakata, Fukuoka, Japan.
          </p>
        </div>
        
        <div className="mt-12 md:mt-0 text-left md:text-right">
          <div className="flex flex-col space-y-2 text-sm text-gray-400">
             <a href="https://x.com/oga_aiichiro" target="_blank" rel="noreferrer" className="hover:text-[#FFCC00] transition-colors">Twitter / X</a>
             <a href="https://github.com/nanaism" target="_blank" rel="noreferrer" className="hover:text-[#FFCC00] transition-colors">GitHub</a>
             <a href="https://qiita.com/oga_aiichiro" target="_blank" rel="noreferrer" className="hover:text-[#FFCC00] transition-colors">Qiita</a>
          </div>
          <p className="mt-8 text-[10px] text-gray-600">
            © {new Date().getFullYear()} AIICHIRO OGA. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
};