"use client";

import React from 'react';
import { motion } from 'framer-motion';

const AboutPage = () => {
    return (
        <div className="min-h-screen bg-black text-white pt-24 pb-20 overflow-x-hidden">
            {/* Hero Section */}
            <div className="relative h-[70vh] flex items-center justify-center overflow-hidden mb-20 bg-gray-900/40">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop')] bg-cover bg-center opacity-20"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>

                {/* Animated Grid Background */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

                <div className="relative z-10 text-center px-4 max-w-5xl">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        className="inline-block mb-4 px-4 py-1.5 rounded-full border border-neon-blue/30 bg-neon-blue/10 text-neon-blue text-sm tracking-widest uppercase font-mono"
                    >
                        Redefining Mobility
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-6xl md:text-8xl font-orbitron font-bold mb-8 text-white tracking-tighter"
                    >
                        We Are <span className="text-neon-blue">Agami GenX</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-xl md:text-3xl text-gray-300 leading-relaxed max-w-4xl mx-auto font-light"
                    >
                        We don't just upgrade cars. We upgrade <span className="text-white font-medium">lives</span>. <br />
                        Bridging the gap between legacy engineering and an autonomous future.
                    </motion.p>
                </div>
            </div>

            {/* The Vision & Story */}
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="space-y-8"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                        Democratizing <br /><span className="text-neon-green">Safety Technology</span>
                    </h2>
                    <div className="space-y-6 text-lg text-gray-400 leading-relaxed">
                        <p>
                            India sees millions of road accidents annually, largely due to human error and lack of accessible safety tech. The industry solution? "Buy a new expensive car."
                        </p>
                        <p>
                            <strong className="text-white">We disagreed.</strong>
                        </p>
                        <p>
                            At Agami GenX, we engineered a way to retrofit specialized AI and aerospace-grade sensors into the vehicles people already own. From the Tata Harrier to the Maruti Brezza, we turn everyday commuters into intelligent machines capable of perception, prediction, and protection.
                        </p>
                        <div>
                            <div className="text-4xl font-bold text-white mb-1">80%</div>
                            <div className="text-sm text-neon-green uppercase tracking-wider">Target Reduction in Accidents by 2030</div>
                        </div>
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="relative"
                >
                    <div className="relative rounded-3xl overflow-hidden border border-gray-800 shadow-[0_0_50px_rgba(0,255,0,0.1)] aspect-[4/3] group">
                        <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop" alt="Engineering" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent"></div>
                        <div className="absolute bottom-8 left-8">
                            <p className="text-white font-mono text-sm border-l-2 border-neon-green pl-3">
                                R&D FACILITY /// AIT PUNE<br />
                                DIGHI, MAHARASHTRA
                            </p>
                        </div>
                    </div>
                    {/* Floating Tech Badge */}
                    <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-black border border-gray-800 rounded-full flex items-center justify-center animate-spin-slow p-2 hidden md:flex">
                        <div className="w-full h-full border border-dashed border-gray-600 rounded-full"></div>
                        <span className="absolute text-neon-green font-bold text-xs tracking-widest">AGAMI GENX SYSTEMS</span>
                    </div>
                </motion.div>
            </div>

            {/* Detailed Features / Tech Stack */}
            <div className="bg-[#0b0b0f] py-32 mb-32 relative overflow-hidden">
                {/* Background Glows */}
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-neon-blue/5 rounded-full blur-[150px] pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-[150px] pointer-events-none"></div>

                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <div className="text-center mb-20">
                        <span className="text-neon-blue font-bold tracking-widest uppercase text-sm mb-4 block">The GenX Advantage</span>
                        <h2 className="text-4xl md:text-6xl font-bold mb-6">Powered By <span className="text-white">Precision</span></h2>
                        <p className="text-gray-400 max-w-2xl mx-auto text-lg">Our proprietary stack combines three layers of intelligence to create a seamless safety net around your vehicle.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                title: 'Neural Vision Layer',
                                icon: '👁️',
                                color: 'text-neon-blue',
                                border: 'hover:border-neon-blue/50',
                                desc: 'Dual-lens cameras that process 60 frames per second. They identify pedestrians, read traffic signs, and detect driver fatigue with 99.8% accuracy.',
                                feat: ['Lane Departure Warning', 'Traffic Sign Rec.', 'Drowsiness Alert']
                            },
                            {
                                title: 'Radar Fusion Grid',
                                icon: '📡',
                                color: 'text-neon-green',
                                border: 'hover:border-neon-green/50',
                                desc: 'Military-grade millimeter-wave radar that penetrates dense fog and heavy rain. It maps the 3D environment to track speed and distance of 50+ objects simultaneously.',
                                feat: ['Adaptive Cruise Control', 'Blind Spot Monitor', 'Collision Avoidance']
                            },
                            {
                                title: 'Predictive Core AI',
                                icon: '🧠',
                                color: 'text-purple-400',
                                border: 'hover:border-purple-400/50',
                                desc: 'The brain of the operation. Trained on 5 million miles of Indian road data, it predicts potential hazards milliseconds before they happen.',
                                feat: ['Trajectory Prediction', 'Auto-Emergency Brake', 'Smart Parking']
                            }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.2 }}
                                className={`bg-black/50 backdrop-blur-sm border border-gray-800 p-10 rounded-2xl ${item.border} transition-all duration-300 group hover:-translate-y-2`}
                            >
                                <div className="text-5xl mb-8 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                                <h3 className={`text-2xl font-bold text-white mb-4 group-hover:${item.color} transition-colors`}>{item.title}</h3>
                                <p className="text-gray-400 mb-8 leading-relaxed h-24">{item.desc}</p>
                                <ul className="space-y-2 border-t border-gray-800 pt-6">
                                    {item.feat.map((f, idx) => (
                                        <li key={idx} className="flex items-center text-sm text-gray-300">
                                            <span className={`w-1.5 h-1.5 rounded-full mr-3 ${item.color.replace('text-', 'bg-')}`}></span>
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Team Section */}
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">Architects of the Future</h2>
                    <p className="text-gray-400">The minds engineering your safety.</p>
                </div>

                <div className="flex flex-col md:flex-row justify-center gap-12 md:gap-20">
                    {/* Team Member 1 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="group text-center w-full md:w-80"
                    >
                        <div className="aspect-[3/4] rounded-2xl overflow-hidden mb-6 relative border border-gray-800 group-hover:border-neon-blue transition-colors shadow-2xl">
                            <img
                                src="/team-member-1.jpg"
                                alt="Lead Engineer"
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-100"
                            />
                            <div className="absolute inset-0 bg-neon-blue/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-1">Lead Engineer</h3>
                        <p className="text-neon-blue font-mono text-sm tracking-wider uppercase">System Architecture</p>
                    </motion.div>

                    {/* Team Member 2 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="group text-center w-full md:w-80"
                    >
                        <div className="aspect-[3/4] rounded-2xl overflow-hidden mb-6 relative border border-gray-800 group-hover:border-neon-blue transition-colors shadow-2xl">
                            <img
                                src="/team-member-2.jpg"
                                alt="Lead Engineer"
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-100"
                            />
                            <div className="absolute inset-0 bg-neon-blue/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-1">Lead Engineer</h3>
                        <p className="text-neon-blue font-mono text-sm tracking-wider uppercase">AI & Perception</p>
                    </motion.div>
                </div>
            </div>

        </div>
    );
};

export default AboutPage;
