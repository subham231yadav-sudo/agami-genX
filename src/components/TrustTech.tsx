import React from 'react';

const TrustTech = () => {
    const brands = ["NVIDIA", "BOSCH", "ARDUINO", "GOOGLE CLOUD"];

    return (
        <section className="py-16 bg-black border-y border-gray-900">
            <div className="max-w-7xl mx-auto px-4 text-center">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                    Engineering You Can <span className="text-neon-green">Trust</span>
                </h2>
                <p className="text-gray-400 mb-12 max-w-2xl mx-auto text-sm">
                    We don't use generic parts. We integrate industry-standard hardware from the world's leaders in automotive tech.
                </p>

                <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                    {brands.map((brand) => (
                        <div key={brand} className="text-2xl md:text-3xl font-bold text-gray-400 font-orbitron hover:text-white transition-colors cursor-default">
                            {brand}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TrustTech;
