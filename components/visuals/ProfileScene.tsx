import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export const ProfileScene = () => {
    const [weather, setWeather] = useState<{temp: number, code: number} | null>(null);

    useEffect(() => {
        fetch('https://api.open-meteo.com/v1/forecast?latitude=33.5902&longitude=130.4017&current_weather=true')
            .then(res => res.json())
            .then(data => {
                if(data.current_weather) {
                    setWeather({
                        temp: data.current_weather.temperature,
                        code: data.current_weather.weathercode
                    });
                }
            })
            .catch(err => console.error("Weather fetch failed", err));
    }, []);

    const getWeatherLabel = (code: number) => {
        if (code <= 1) return "Sunny";
        if (code <= 3) return "Cloudy";
        if (code <= 60) return "Rainy";
        return "Snow/Other";
    };

    const getWeatherIcon = (code: number) => {
        if (code <= 1) return "☀️";
        if (code <= 3) return "☁️";
        if (code <= 60) return "☂️";
        return "☃️";
    };

    return (
        <div className="relative w-full h-[500px] flex items-center justify-center bg-gray-200 rounded-sm overflow-hidden border border-gray-200 shadow-inner">
            {/* Map Background (Hakata East 3-14-1) */}
            <div className="absolute inset-0 z-0">
                <iframe 
                    src="https://maps.google.com/maps?q=%E7%A6%8F%E5%B2%A1%E7%9C%8C%E7%A6%8F%E5%B2%A1%E5%B8%82%E5%8D%9A%E5%A4%9A%E5%8C%BA%E5%8D%9A%E5%A4%9A%E9%A7%85%E6%9D%B13%E4%B8%81%E7%9B%AE14-1&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    width="100%" 
                    height="100%" 
                    style={{ border: 0, filter: 'grayscale(100%) opacity(0.5)' }} 
                    allowFullScreen={false} 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Office Map"
                ></iframe>
                {/* Overlay */}
                <div className="absolute inset-0 bg-white/20 pointer-events-none"></div>
            </div>

            <motion.div 
                className="absolute top-6 right-6 md:right-12 bg-white/95 backdrop-blur-xl p-6 shadow-2xl border-l-[6px] border-[#FFCC00] z-20 min-w-[200px]"
                initial={{ y: -20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
            >
                <div className="flex justify-between items-start mb-1">
                    <div>
                        <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FFCC00] animate-pulse"></span>
                            Current Base
                        </div>
                        <div className="text-2xl font-black font-serif tracking-tight text-[#111]">Fukuoka</div>
                    </div>
                </div>

                {weather ? (
                    <div className="mt-3">
                        <div className="flex items-start justify-between">
                            <div className="flex items-baseline">
                                <span className="text-5xl font-black tracking-tighter text-[#111] leading-none">
                                    {Math.round(weather.temp)}
                                </span>
                                <span className="text-xl font-medium text-gray-400 ml-1">°C</span>
                            </div>
                            <div className="text-3xl filter grayscale opacity-80">{getWeatherIcon(weather.code)}</div>
                        </div>
                        <div className="mt-2 text-xs font-bold uppercase tracking-wider text-gray-500">
                             {getWeatherLabel(weather.code)}
                        </div>
                    </div>
                ) : (
                    <div className="h-16 flex items-center">
                         <div className="text-xs text-gray-300 font-mono animate-pulse">Fetching Data...</div>
                    </div>
                )}
            </motion.div>

            <div className="relative z-10 w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-8 border-white shadow-2xl group bg-gray-200">
                <div className="absolute inset-0 bg-[#FFCC00] opacity-0 group-hover:opacity-20 transition-opacity duration-500 z-20 pointer-events-none"></div>
                <img 
                    src="https://unavatar.io/twitter/oga_aiichiro" 
                    alt="Aiichiro Oga"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-110"
                    onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = "https://ui-avatars.com/api/?name=Aiichiro+Oga&background=111&color=fff";
                    }}
                />
            </div>
            
            <motion.div 
                className="absolute left-10 md:left-20 bottom-10 bg-[#111] text-white text-[10px] font-bold px-4 py-2 tracking-widest uppercase shadow-lg"
                initial={{ x: -20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
            >
                @oga_aiichiro
            </motion.div>
        </div>
    );
};
