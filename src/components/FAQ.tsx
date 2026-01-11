"use client";
import React, { useState } from 'react';

const FAQ = () => {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const questions = [
        {
            q: "Is this modification street legal in India?",
            a: "Yes, our 'GenX Standard' kits are designed to be fully compliant with the Motor Vehicles Act. We focus on non-structural upgrades (Sensors, AI Dashcams, and Interior Tech) that do not alter the chassis. For exterior body kits, our legal team assists you in getting the necessary RTO endorsements to ensure your RC is updated and valid."
        },
        {
            q: "Will this void my car's manufacturer warranty?",
            a: "Most manufacturers void warranties for third-party electronics. However, Agami GenX offers a comprehensive 2-Year 'Shield Protection' Warranty on all our modifications. If our system causes an issue, we fix it—free of charge. We replace your fear with our guarantee."
        },
        {
            q: "Can your system really drive the car? (Autonomy Level)",
            a: "Our system provides Level 2+ ADAS (Advanced Driver Assistance). This means the car can handle steering, braking, and lane-keeping on highways, but you must keep your eyes on the road. Fully driverless (Level 5) features are currently locked for 'Private Track Use Only' until Indian regulations allow them on public roads."
        },
        {
            q: "How long does the installation take?",
            a: "For the Basic Safety Package, it takes 24 hours. For the full 'Avatar' transformation (Body kit + AI System), we require your vehicle for 5-7 working days at our Pune workshop to ensure perfect calibration."
        }
    ];

    return (
        <section id="faq" className="py-20 bg-[#050510] relative">
            <div className="max-w-3xl mx-auto px-4">
                <h2 className="text-3xl md:text-5xl font-bold text-center mb-12 text-white">
                    Frequently Asked <span className="text-neon-blue">Questions</span>
                </h2>

                <div className="space-y-4">
                    {questions.map((item, index) => (
                        <div key={index} className="border border-gray-800 rounded-lg bg-gray-900/50 overflow-hidden">
                            <button
                                className="w-full text-left px-6 py-4 flex items-center justify-between hover:bg-gray-800 transition-colors"
                                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                            >
                                <span className="font-medium text-gray-200">{item.q}</span>
                                <svg
                                    className={`w-5 h-5 text-neon-blue transform transition-transform duration-300 ${activeIndex === index ? 'rotate-180' : ''}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            <div
                                className={`transition-all duration-300 ease-in-out ${activeIndex === index ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}
                            >
                                <div className="px-6 pb-4 text-gray-400 text-sm leading-relaxed border-t border-gray-800 pt-4">
                                    {item.a}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
