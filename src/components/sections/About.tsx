import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ABOUT_CONTENT } from '../../data/content';
import { RubiksScene } from '../visuals/RubiksScene';
import { ErrorBoundary } from '../ui/ErrorBoundary';

export const About = () => {
    const varaRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (window.Vara && varaRef.current) {
            varaRef.current.innerHTML = '';
            try {
                new window.Vara(
                    "#about-vara",
                    "https://cdn.jsdelivr.net/npm/vara@1.4.0/fonts/Satisfy/SatisfySL.json",
                    [
                        {
                            text: ABOUT_CONTENT.varaText,
                            fontSize: 40,
                            strokeWidth: 1.5,
                            color: "#FFCC00",
                            duration: 1500,
                            textAlign: "left",
                            x: 0,
                            y: 10,
                        }
                    ]
                );
            } catch(e) {
                console.error(e);
            }
        }

        return () => {
            if (varaRef.current) {
                varaRef.current.innerHTML = '';
            }
        };
    }, []);

    return (
        <section id={ABOUT_CONTENT.id} className="min-h-[80vh] flex items-center bg-white relative overflow-hidden py-24 border-t border-gray-100">
             <div className="container mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                 {/* Text Content */}
                 <div className="order-2 md:order-1">
                     <div id="about-vara" ref={varaRef} className="h-20 w-full max-w-[300px] -ml-2"></div>
                     <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-4xl md:text-6xl font-black font-serif mb-8 leading-[1.1]"
                     >
                         {ABOUT_CONTENT.titleLines.map((line, i) => (
                             <span key={i} className={`block ${line.muted ? 'text-gray-400' : ''}`}>
                                 {line.text}
                             </span>
                         ))}
                     </motion.h2>

                     <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="space-y-6 text-gray-600 font-medium leading-relaxed relative"
                     >
                         <div className="absolute left-[-20px] top-2 bottom-2 w-[2px] bg-accent hidden md:block"></div>
                         {ABOUT_CONTENT.paragraphs.map((p, idx) => (
                             <p key={idx} className="whitespace-pre-line">{p}</p>
                         ))}
                     </motion.div>
                 </div>

                 {/* Visual - Rubiks Cube */}
                 <div className="order-1 md:order-2 flex justify-center md:justify-end">
                     <ErrorBoundary><RubiksScene /></ErrorBoundary>
                 </div>
             </div>
        </section>
    );
};
