export const Footer = () => {
  return (
    <footer className="relative z-10 bg-primary text-white py-20 border-t-4 border-accent">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-start md:items-end">
        <div>
          <p className="text-3xl font-bold mb-2 tracking-tighter">aiichiro.jp</p>
          <p className="text-gray-500 text-xs tracking-widest uppercase">
            Web Engineer based in Hakata, Fukuoka, Japan.
          </p>
        </div>

        <div className="mt-12 md:mt-0 text-left md:text-right">
          <div className="flex flex-col space-y-2 text-sm text-gray-400">
             <a href="https://x.com/oga_aiichiro" target="_blank" rel="noreferrer" aria-label="Twitter / X (opens in new tab)" className="hover:text-accent transition-colors">Twitter / X</a>
             <a href="https://github.com/nanaism" target="_blank" rel="noreferrer" aria-label="GitHub (opens in new tab)" className="hover:text-accent transition-colors">GitHub</a>
             <a href="https://qiita.com/oga_aiichiro" target="_blank" rel="noreferrer" aria-label="Qiita (opens in new tab)" className="hover:text-accent transition-colors">Qiita</a>
             <a href="https://zenn.dev/lv" target="_blank" rel="noreferrer" aria-label="Zenn (opens in new tab)" className="hover:text-accent transition-colors">Zenn</a>
             <a href="https://connpass.com/user/ai-oga" target="_blank" rel="noreferrer" aria-label="connpass (opens in new tab)" className="hover:text-accent transition-colors">connpass</a>
             <a href="https://speakerdeck.com/nanaism" target="_blank" rel="noreferrer" aria-label="Speaker Deck (opens in new tab)" className="hover:text-accent transition-colors">Speaker Deck</a>
             <a href="https://oga.aiichiro.jp" target="_blank" rel="noreferrer" aria-label="Misskey (opens in new tab)" className="hover:text-accent transition-colors">Misskey</a>
          </div>
          <p className="mt-8 text-[10px] text-gray-600">
            © {new Date().getFullYear()} AIICHIRO OGA. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
};
