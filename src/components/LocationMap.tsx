import React from 'react';

const LocationMap = () => {
    return (
        <section className="py-20 bg-black text-white px-4 relative">
            <div className="max-w-6xl mx-auto text-center">
                <h2 className="text-3xl md:text-5xl font-bold mb-12 text-white">
                    Visit our <span className="text-neon-blue">HQ</span>
                </h2>

                <div className="relative w-full h-[500px] rounded-xl overflow-hidden border-2 border-neon-blue/30 shadow-neon-blue-box group">
                    {/* Fallback visual for Map */}
                    <div className="absolute inset-0 bg-[#050510] flex items-center justify-center">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3781.2096437362056!2d73.879153!3d18.609638!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTjCsDM2JzM0LjciTiA3M8KwNTInNDUuMCJF!5e0!3m2!1sen!2sin!4v1768081872645!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>

                        <div className="absolute top-4 right-4 z-10 p-4 bg-black/80 border border-neon-blue rounded-lg backdrop-blur-sm pointer-events-none">
                            <p className="text-neon-green font-bold text-lg mb-1">Agami GenX HQ</p>
                            <p className="text-white text-xs mb-1">Ait pune dighi Maharashtra</p>
                            <div className="flex gap-2 items-center">
                                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                <span className="text-xs text-green-400">Open for Visits</span>
                            </div>
                        </div>
                    </div>

                    {/* Overlay Effects */}
                    <div className="absolute inset-0 pointer-events-none bg-scanline opacity-10"></div>
                </div>
            </div>
        </section>
    );
};

export default LocationMap;
