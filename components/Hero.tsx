import React from 'react';

const Hero = () => {
    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-gray-900">
            {/* Background Animation Placeholder */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-900/90" />
                {/* In production, replace with actual video/canvas */}
                <div className="w-full h-full bg-[url('https://placehold.co/1920x1080/000000/00f3ff.png?text=Chassis+Scan+Animation')] bg-cover bg-center opacity-50 animate-pulse" />
            </div>

            <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tighter shadow-neon">
                    Upgrade Your Car to the <span className="text-neon-blue">Future</span>
                </h1>
                <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
                    Transform your vehicle into a semi-autonomous machine with Agami GenX AI technology.
                </p>
                <button className="bg-neon-blue text-black font-bold py-3 px-8 rounded-full text-lg hover:bg-neon-blue/80 transition-all shadow-lg shadow-neon-blue/50">
                    Get Started
                </button>
            </div>
        </section>
    );
};

export default Hero;
