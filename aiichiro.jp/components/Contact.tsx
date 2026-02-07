import React from 'react';
import { motion } from 'framer-motion';
import { CONTACT_CONTENT } from '../data/content';

interface Props {
  id: string;
}

export const Contact: React.FC<Props> = ({ id }) => {
  return (
    <section id={id} className="relative py-32 bg-[#FFCC00] overflow-hidden">
      {/* Static Dot Matrix Background */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
            backgroundImage: 'radial-gradient(#000 1.5px, transparent 1.5px)',
            backgroundSize: '24px 24px',
            backgroundPosition: 'center'
        }}
      ></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 text-center pointer-events-none">
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="pointer-events-auto"
        >
            <div className="mb-6 border-b border-black/20 pb-2 inline-block">
                <span className="text-xs font-bold tracking-[0.3em] uppercase text-black/60">
                    Contact
                </span>
            </div>
            <br />
            
            <h2 className="inline-block text-left text-4xl md:text-6xl font-black text-[#111] leading-tight mb-8 whitespace-pre-line">
                {CONTACT_CONTENT.title}
            </h2>
            
            <p className="text-black/70 font-medium text-sm md:text-base tracking-widest uppercase mb-12">
                {CONTACT_CONTENT.subtitle}
            </p>

            <a 
                href={CONTACT_CONTENT.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center bg-[#111] text-white font-bold py-5 px-12 md:px-16 text-lg tracking-widest shadow-2xl overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1"
            >
                <span className="relative z-10 flex items-center gap-4">
                   {CONTACT_CONTENT.buttonText}
                   <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="opacity-80 group-hover:opacity-100">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </span>
                
                <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left z-0 opacity-10"></div>
            </a>
        </motion.div>
      </div>
    </section>
  );
};