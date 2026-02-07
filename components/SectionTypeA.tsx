import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

interface Props {
  id: string;
  title: string;
  subtitle?: string;
  tag?: string;
  bgColor?: string;
  textColor?: string;
}

export const SectionTypeA: React.FC<Props> = ({ 
  id, 
  title, 
  subtitle, 
  tag, 
  bgColor = 'bg-white',
  textColor = 'text-[#111]' 
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-20%" });

  return (
    <section id={id} className={`min-h-[60vh] flex items-center py-24 ${bgColor} relative border-t border-gray-100 overflow-hidden`}>
      {/* Background Text Decoration */}
      <div className={`absolute right-0 bottom-0 text-[10rem] md:text-[15rem] font-black ${textColor === 'text-white' ? 'text-gray-800' : 'text-gray-50'} opacity-50 leading-none pointer-events-none select-none overflow-hidden font-serif`}>
         {tag?.substring(0, 3)}
      </div>

      <div ref={ref} className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row gap-8 md:gap-16">
            <div className="md:w-1/4 pt-2">
                {tag && (
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="flex items-center gap-3"
                >
                    <span className="w-8 h-[2px] bg-[#FFCC00]"></span>
                    <span className={`text-xs font-bold tracking-[0.2em] uppercase ${textColor === 'text-white' ? 'text-gray-400' : 'text-gray-400'}`}>
                        {tag}
                    </span>
                </motion.div>
                )}
            </div>
            
            <div className="md:w-3/4">
                <motion.h2 
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
                className={`text-4xl md:text-5xl lg:text-7xl font-serif font-bold leading-tight mb-8 ${textColor}`}
                >
                {title.split('\n').map((line, i) => (
                    <span key={i} className="block">{line}</span>
                ))}
                </motion.h2>
                
                {subtitle && (
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className={`border-l-2 ${textColor === 'text-white' ? 'border-gray-700' : 'border-gray-200'} pl-6`}
                >
                    <p className={`${textColor === 'text-white' ? 'text-gray-400' : 'text-gray-500'} font-medium text-sm md:text-base tracking-widest uppercase`}>
                    {subtitle}
                    </p>
                </motion.div>
                )}
            </div>
        </div>
      </div>
    </section>
  );
};