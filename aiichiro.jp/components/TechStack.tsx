import React from 'react';
import { motion } from 'framer-motion';
import { SECTION_IDS } from '../constants';
import { TECH_STACK_CONTENT } from '../data/content';

export const TechStack: React.FC = () => {
  return (
    <section id={SECTION_IDS.SOLUTION} className="py-32 bg-white relative border-t border-gray-100">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
            variants={{
                hidden: { opacity: 0 },
                visible: {
                    opacity: 1,
                    transition: { staggerChildren: 0.1 }
                }
            }}
            className="mb-20 max-w-3xl"
        >
            <motion.div 
                variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6 } } }}
                className="flex items-center gap-3 mb-6"
            >
                <span className="w-8 h-[2px] bg-[#FFCC00]"></span>
                <span className="text-gray-400 text-xs font-bold tracking-[0.3em] uppercase">
                    {TECH_STACK_CONTENT.tag}
                </span>
            </motion.div>
            <motion.h2 
                variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } }}
                className="text-4xl md:text-5xl font-black text-[#111] leading-tight mb-6"
            >
                {TECH_STACK_CONTENT.title}
            </motion.h2>
            <motion.p 
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } }}
                className="text-gray-600 leading-relaxed"
            >
                {TECH_STACK_CONTENT.description}
            </motion.p>
        </motion.div>

        <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
            variants={{
                hidden: { opacity: 0 },
                visible: {
                    opacity: 1,
                    transition: { staggerChildren: 0.15, delayChildren: 0.2 }
                }
            }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16"
        >
            {TECH_STACK_CONTENT.categories.map((category, idx) => (
                <motion.div 
                    key={idx}
                    variants={{ 
                        hidden: { opacity: 0, y: 30 }, 
                        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } 
                    }}
                    className="group"
                >
                    <div className="mb-6 pb-4 border-b border-gray-200 group-hover:border-[#FFCC00] transition-colors duration-500">
                        <span className="block text-[#FFCC00] text-xs font-bold mb-2">0{idx + 1}</span>
                        <h3 className="text-xl font-bold text-[#111] mb-2">{category.title}</h3>
                        <p className="text-xs text-gray-400">{category.description}</p>
                    </div>
                    
                    <ul className="space-y-3">
                        {category.skills.map((skill, sIdx) => (
                            <li key={sIdx} className="flex items-center gap-3 text-sm font-medium text-gray-600 group-hover:text-[#111] transition-colors">
                                <span className="w-1.5 h-1.5 bg-gray-300 rounded-full group-hover:bg-[#FFCC00] transition-colors"></span>
                                {skill}
                            </li>
                        ))}
                    </ul>
                </motion.div>
            ))}
        </motion.div>
      </div>
    </section>
  );
};