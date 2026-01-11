import React from 'react';

const Hero = () => {
    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-gray-900">
            {/* Background Animation Placeholder */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-gray-900" />

                {/* Cinematic Background Video */}
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-luminosity"
                >
                    <source src="https://lh3.googleusercontent.com/notebooklm/AG60hOrR-MBc1ubSGVnQsExq2WWKFWeo9qfGBhPWpcbrp9a-4ZQ6IBI0kfEK2r_VuvsjsY33SGbXLXbNIC6uf2_WENxYo8Lf9Sv4BoOFGGhS2KfJTyYTQfkF3tp7QXeTrYUFNffH3G7Run59VRIo1VRuTJgmTzJF1g=m22?authuser=0" type="video/mp4" />
                </video>

                {/* Scanning Line */}
                <div className="absolute w-full h-1 bg-neon-blue/50 shadow-[0_0_20px_#00f3ff] animate-scan opacity-50 z-10" />

                {/* Grid Overlay for Tech feel */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#00f3ff10_1px,transparent_1px),linear-gradient(to_bottom,#00f3ff10_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_100%)] mix-blend-overlay" />
            </div>

            <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
                <h1 className="text-5xl md:text-8xl font-orbitron font-bold text-white mb-6 tracking-wide shadow-neon uppercase">
                    Don't Buy New. <span className="text-neon-blue drop-shadow-[0_0_15px_rgba(0,243,255,0.8)]">Evolve.</span>
                </h1>
                <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed font-light">
                    We retrofit legacy vehicles with Grade-5 Radar, LIDAR mapping, and AI-assisted pilot systems. Experience the future of driving in the car you already own.
                </p>
                <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
                    <a href="/accessories" className="relative group bg-neon-blue text-black font-orbitron font-bold py-4 px-12 rounded-full text-lg uppercase tracking-wider hover:bg-white transition-all shadow-[0_0_30px_rgba(0,243,255,0.4)] hover:shadow-[0_0_50px_rgba(0,243,255,0.6)] animate-pulse">
                        <span className="relative z-10">Initialize Upgrade</span>
                        <div className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-20 blur-md transition-opacity"></div>
                    </a>

                    {/* Schematic Visual */}
                    <div className="hidden md:block w-64 h-32 relative border border-neon-blue/30 rounded-xl bg-black/60 p-3 backdrop-blur-md shadow-2xl">
                        <p className="text-[10px] text-neon-blue mb-1 text-left tracking-[0.2em] font-mono">SENSOR ARCHITECTURE</p>
                        <img src="/sensor-schematic.png" alt="Sensor Schematic" className="w-full h-full object-contain opacity-90 drop-shadow-[0_0_5px_rgba(0,243,255,0.5)]" />
                        <div className="absolute top-2 right-2 w-2 h-2 bg-neon-green rounded-full animate-ping"></div>
                    </div>
                </div>
            </div>
        </section >
    );
};

export default Hero;
