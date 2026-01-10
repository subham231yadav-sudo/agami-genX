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
                        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neon-blue/40 to-transparent"></div>

                        {/* Simulated Map Grid */}
                        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:40px_40px] opacity-20"></div>

                        <div className="text-center z-10 p-6 bg-black/80 border border-neon-blue rounded-lg backdrop-blur-sm">
                            <p className="text-neon-green font-bold text-xl mb-2">Agami GenX Station</p>
                            <p className="text-gray-400">123 Future Boulevard, Neo-Tokyo District</p>
                            <div className="mt-4 flex gap-4 justify-center">
                                <div className="w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
                                <span className="text-xs text-red-400">Live Status: Open</span>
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
