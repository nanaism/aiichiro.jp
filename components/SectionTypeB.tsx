import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface Props {
  id: string;
  title: string;
  description: string;
  tag: string;
  visualComponent: React.ReactNode;
  reverse?: boolean; // Option to swap left/right positions
}

export const SectionTypeB: React.FC<Props> = ({ id, title, description, tag, visualComponent, reverse = false }) => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section id={id} ref={containerRef} className="py-32 md:py-48 bg-transparent relative z-10 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        
        {/* Visual Side */}
        <div className={`md:col-span-6 order-1 ${reverse ? 'md:order-2' : 'md:order-1'}`}>
          <motion.div
             initial={{ opacity: 0, scale: 0.95, y: 20 }}
             whileInView={{ opacity: 1, scale: 1, y: 0 }}
             viewport={{ once: true, margin: "-10%" }}
             transition={{ duration: 0.8, ease: "easeOut" }}
             className="relative"
          >
            <motion.div style={{ y }}>
                {visualComponent}
            </motion.div>
          </motion.div>
        </div>

        {/* Text Content Side */}
        <div className={`md:col-span-6 order-2 ${reverse ? 'md:order-1' : 'md:order-2'}`}>
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-20%" }}
            variants={{
                hidden: { opacity: 0 },
                visible: {
                    opacity: 1,
                    transition: {
                        staggerChildren: 0.15,
                        delayChildren: 0.2
                    }
                }
            }}
            className="flex flex-col items-start bg-white/80 backdrop-blur-sm p-8 rounded-sm border border-gray-100 shadow-sm"
          >
             <motion.span 
                variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0, transition: { duration: 0.5 } } }}
                className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 flex items-center gap-2"
             >
                <span className="w-8 h-[1px] bg-gray-400"></span>
                {tag}
             </motion.span>
             
             <div className="mb-8">
                 <h2 className="text-3xl md:text-5xl font-black leading-tight">
                    {title.split('\n').map((t, i) => (
                        <motion.span 
                            key={i} 
                            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } }}
                            className="block"
                        >
                            {t}
                        </motion.span>
                    ))}
                 </h2>
             </div>

             <motion.p 
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
                className="text-gray-600 text-lg leading-loose border-l-4 border-[#FFCC00] pl-6 whitespace-pre-wrap"
             >
                {description}
             </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};