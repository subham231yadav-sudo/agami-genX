import React from 'react';

const Pricing = () => {
    const plans = [
        {
            name: "The Scout",
            subtitle: "Safety Focus",
            price: "₹24,999",
            bestFor: "Daily Commuters",
            features: ["AI Dashcam (Lane Departure)", "Blind Spot Monitor Sensors", "Smart Seatbelt Tensioners", "GPS Tracking App"],
            highlight: false
        },
        {
            name: "The Pilot",
            subtitle: "Comfort Focus",
            price: "₹89,999",
            bestFor: "Highway Travelers",
            features: ["Everything in Scout +", "Adaptive Cruise Control", "360-Degree Radar Mapping", "Auto-Emergency Braking (AEB)", "Digital HUD Integration"],
            highlight: true,
            badge: "Most Popular"
        },
        {
            name: "The Avatar",
            subtitle: "Full Transformation",
            price: "₹2,49,999+",
            bestFor: "Tech Enthusiasts",
            features: ["Everything in Pilot +", "Full 'Cyber-Mod' Body Kit", "Interior Mood Lighting (App)", "Voice-Activated Systems", "Level 2+ Autonomy (Track Mode)"],
            highlight: false
        }
    ];

    return (
        <section id="pricing" className="py-20 bg-gray-900 text-white px-4 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-blue/5 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto relative z-10">
                <h2 className="text-3xl md:text-5xl font-bold text-center mb-16">
                    Choose Your <span className="text-neon-blue">Upgrade</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                    {plans.map((plan, idx) => (
                        <div
                            key={idx}
                            className={`relative p-8 rounded-2xl border ${plan.highlight ? 'border-neon-blue bg-black/60 shadow-[0_0_30px_rgba(0,243,255,0.15)] scale-105' : 'border-gray-800 bg-black/40'} transition-all duration-300 hover:-translate-y-2`}
                        >
                            {plan.highlight && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-neon-blue to-blue-600 text-black px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                                    {plan.badge}
                                </div>
                            )}

                            <h3 className={`text-2xl font-bold ${plan.highlight ? 'text-white' : 'text-gray-300'}`}>{plan.name}</h3>
                            <p className="text-sm text-neon-blue mb-2">{plan.subtitle}</p>
                            <div className="text-3xl font-bold mb-1 font-orbitron">{plan.price}</div>
                            <p className="text-xs text-gray-500 mb-6 uppercase tracking-widest">Best For: {plan.bestFor}</p>

                            <ul className="space-y-4 mb-8">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-center text-gray-300 text-sm">
                                        <svg className={`w-5 h-5 mr-3 ${plan.highlight ? 'text-neon-blue' : 'text-gray-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <button className={`w-full py-3 rounded-xl font-bold transition-all ${plan.highlight ? 'bg-neon-blue text-black hover:bg-neon-blue/90 shadow-lg shadow-neon-blue/25' : 'bg-gray-800 text-white hover:bg-gray-700'}`}>
                                Select Plan
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pricing;
