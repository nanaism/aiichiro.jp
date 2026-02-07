import React from 'react';
import { motion } from 'framer-motion';

interface Props {
  id: string;
  title: string;
  items: { title: string; desc: string; icon: string }[];
}

const Card = ({ title, desc, icon, index }: { title: string, desc: string, icon: string, index: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1, duration: 0.6 }}
    className="bg-white border border-gray-100 p-8 shadow-sm hover:shadow-lg transition-shadow relative overflow-hidden group"
  >
    <div className="absolute top-0 left-0 w-1 h-0 bg-[#FFCC00] transition-all duration-300 group-hover:h-full"></div>
    <div className="text-4xl mb-6 text-gray-300 font-thin">{icon}</div>
    <h3 className="text-xl font-bold mb-4">{title}</h3>
    <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
    <div className="absolute bottom-4 right-4 text-[10px] text-gray-300 font-mono tracking-widest">
      0{index + 1}
    </div>
  </motion.div>
);

export const SectionTypeC: React.FC<Props> = ({ id, title, items }) => {
  return (
    <section id={id} className="py-32 bg-white relative">
        {/* Background Grid */}
        <div className="absolute inset-0 pointer-events-none" 
             style={{ 
               backgroundImage: 'radial-gradient(#ddd 1px, transparent 1px)', 
               backgroundSize: '20px 20px' 
             }}>
        </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="mb-20 max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            <span className="bg-[#FFCC00] px-2 py-1 mr-4 text-sm font-black tracking-widest uppercase text-black inline-block align-middle transform -translate-y-1">Skill Set</span>
            {title}
          </h2>
          <p className="text-gray-600">
            フロントエンドからバックエンドまで。<br/>
            流行りよりも「その場面で一番合う技術」を選びます。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((item, idx) => (
            <Card key={idx} {...item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};