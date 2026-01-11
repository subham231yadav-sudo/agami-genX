"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const serviceDetails = [
    {
        id: 1,
        gif: "/gif-1.gif",
        shortTitle: "DRIVER MONITORING",
        title: "MONITORING: Adaptive Interface",
        subtitle: "The AI Co-Pilot That Watches Over You",
        description: "A state-of-the-art Driver Monitoring System (DMS) that functions as a silent guardian inside the cabin.",
        features: [
            { name: "Gaze & Fatigue Tracking", desc: "Uses infrared cameras to track eye movements (saccades) and blink rates. If the driver closes their eyes or nods off, the system triggers an immediate wake-up alert." },
            { name: "Distraction Detection", desc: "Instantly recognizes unsafe behaviors like smoking, phone usage, or looking away from the road for too long." },
            { name: "Biometric ID", desc: "Identifies who is driving and automatically adjusts settings to their profile." }
        ],
        color: "text-neon-blue",
        borderColor: "group-hover:border-neon-blue/50",
        glow: "hover:shadow-[0_0_30px_rgba(0,243,255,0.3)]"
    },
    {
        id: 2,
        gif: "/gif-2.gif",
        shortTitle: "ADAPTIVE UI",
        title: "ADAPTIVE UI: Sensor Display",
        subtitle: "From Legacy Dashboard to Digital Cockpit",
        description: "We replace outdated analog dials with a modern, high-definition touch interface that evolves based on driving conditions.",
        features: [
            { name: "Context-Aware Visuals", desc: "The screen emphasizes navigation during travel but instantly switches to 'Alert Mode' (flashing red/amber) when a threat is detected." },
            { name: "Voice-First Control", desc: "Integrated voice assistants allow drivers to control music, maps, and cabin settings without taking hands off the wheel." },
            { name: "Heads-Up Integration", desc: "Critical data is projected into the driver's line of sight so they never look down." }
        ],
        color: "text-neon-green",
        borderColor: "group-hover:border-neon-green/50",
        glow: "hover:shadow-[0_0_30px_rgba(10,255,0,0.3)]"
    },
    {
        id: 3,
        gif: "/gif-3.gif",
        shortTitle: "SENSOR FUSION",
        title: "INTEGRATION: Sensor Fusion",
        subtitle: "Military-Grade 360° Spatial Awareness",
        description: "The backbone of our safety tech. We don't rely on just one type of sensor; we 'fuse' data from three distinct sources to create a fail-safe environment.",
        features: [
            { name: "Multi-Layer Redundancy", desc: "Combines LiDAR (for precise 3D shape detection), Radar (for long-range distance and speed), and Optical Cameras (for lane and sign recognition)." },
            { name: "All-Weather Vision", desc: "Unlike standard cameras that fail in rain or fog, our fused radar system 'sees' through bad weather to detect obstacles." },
            { name: "Blind Spot Elimination", desc: "Ultrasonic sensors cover the car's perimeter, ensuring no object—whether a pedestrian or a pillar—goes unnoticed." }
        ],
        color: "text-purple-400",
        borderColor: "group-hover:border-purple-500/50",
        glow: "hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]"
    },
    {
        id: 4,
        gif: "/gif-4.gif",
        shortTitle: "REAL-TIME ANALYSIS",
        title: "ADAS VISUALIZATION: Real-Time Analysis",
        subtitle: "Predicting Crashes Before They Happen",
        description: "The system doesn't just show you the road; it understands it. It processes sensor data in milliseconds to visualize safety zones.",
        features: [
            { name: "Dynamic Safe Zones", desc: "Visualizes a 'Green' (Safe) or 'Red' (Danger) zone behind the car ahead, calculating braking distance in real-time based on speed." },
            { name: "Object Classification", desc: "Distinguishes between cars, trucks, cyclists, and pedestrians, applying different caution algorithms for each." },
            { name: "Active Path Prediction", desc: "Projects lines on the display showing exactly where your car will go based on the current steering angle, making highway merging and parking effortless." }
        ],
        color: "text-red-400",
        borderColor: "group-hover:border-red-500/50",
        glow: "hover:shadow-[0_0_30px_rgba(239,68,68,0.3)]"
    }
];

const Services = () => {
    const [selectedId, setSelectedId] = useState<number | null>(null);
    const timeoutRef = React.useRef<NodeJS.Timeout | null>(null);

    // Lock body scroll when modal is open
    React.useEffect(() => {
        if (selectedId) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
        };
    }, [selectedId]);

    const transition: any = { type: "spring", stiffness: 300, damping: 30 };

    const handleMouseEnter = (id: number) => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => {
            setSelectedId(id);
        }, 700);
    };

    const handleMouseLeave = () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };

    return (
        <section id="services" className="py-20 bg-black text-white px-4 relative z-0">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-4xl md:text-6xl font-orbitron font-bold text-center mb-16 uppercase tracking-wider text-white">
                    Our <span className="text-neon-blue drop-shadow-[0_0_10px_rgba(0,243,255,0.5)]">Services</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {serviceDetails.map((service) => (
                        <motion.div
                            layoutId={`card-container-${service.id}`}
                            transition={transition}
                            key={service.id}
                            className={`relative rounded-2xl overflow-hidden border border-gray-800 bg-gray-900 group transition-all duration-300 ${service.borderColor} ${service.glow}`}
                            whileHover={{ scale: 1.02 }}
                        >
                            {/* Hover Trigger Zone - Center 60% */}
                            <div
                                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] z-20 cursor-pointer"
                                onMouseEnter={() => handleMouseEnter(service.id)}
                                onMouseLeave={handleMouseLeave}
                            ></div>

                            <motion.div layoutId={`card-image-container-${service.id}`} transition={transition} className="aspect-video relative pointer-events-none">
                                <motion.img
                                    layoutId={`card-image-${service.id}`}
                                    transition={transition}
                                    src={service.gif}
                                    alt={service.title}
                                    className="absolute inset-0 w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                                <motion.div layoutId={`card-label-${service.id}`} transition={transition} className="absolute bottom-4 left-4">
                                    <span className={`bg-black/50 backdrop-blur-md px-3 py-1 rounded border border-white/10 text-xs font-bold ${service.color}`}>
                                        {service.shortTitle}
                                    </span>
                                </motion.div>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>

                <AnimatePresence>
                    {selectedId && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center px-4" onClick={() => setSelectedId(null)}>
                            {/* Backdrop */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                            />

                            {/* Expanded Card */}
                            {serviceDetails.map((service) => (
                                service.id === selectedId && (
                                    <motion.div
                                        layoutId={`card-container-${service.id}`}
                                        transition={transition}
                                        key={service.id}
                                        className="relative w-full max-w-5xl bg-[#0a0a12] rounded-3xl overflow-hidden border border-gray-700 shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        {/* Left Side: GIF */}
                                        <motion.div layoutId={`card-image-container-${service.id}`} transition={transition} className="w-full md:w-1/2 relative h-64 md:h-auto">
                                            <motion.img
                                                layoutId={`card-image-${service.id}`}
                                                transition={transition}
                                                src={service.gif}
                                                alt={service.title}
                                                className="absolute inset-0 w-full h-full object-contain bg-black"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a12] via-transparent to-transparent md:bg-gradient-to-r"></div>

                                            <button
                                                onClick={() => setSelectedId(null)}
                                                className="absolute top-4 left-4 md:hidden bg-black/50 p-2 rounded-full text-white backdrop-blur-md"
                                            >
                                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                                            </button>
                                        </motion.div>

                                        {/* Right Side: Content */}
                                        <div className="w-full md:w-1/2 p-8 overflow-y-auto">
                                            <div className="flex justify-between items-start mb-2">
                                                <motion.div layoutId={`card-label-${service.id}`} transition={transition}>
                                                    <span className={`text-xs font-bold tracking-widest uppercase mb-2 block ${service.color}`}>
                                                        {service.shortTitle}
                                                    </span>
                                                </motion.div>
                                                <button
                                                    onClick={() => setSelectedId(null)}
                                                    className="hidden md:block text-gray-400 hover:text-white transition-colors"
                                                >
                                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                                                </button>
                                            </div>

                                            <motion.h3
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.1 }}
                                                className="text-2xl md:text-3xl font-bold text-white mb-2 font-orbitron"
                                            >
                                                {service.title.split(': ')[1]}
                                            </motion.h3>

                                            <motion.p
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.2 }}
                                                className="text-gray-400 italic mb-6 border-l-2 border-gray-700 pl-4"
                                            >
                                                "{service.subtitle}"
                                            </motion.p>

                                            <motion.div
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.3 }}
                                                className="mb-8"
                                            >
                                                <h4 className="text-white font-bold mb-2 uppercase text-sm tracking-wider">What it is</h4>
                                                <p className="text-gray-300 text-sm leading-relaxed">
                                                    {service.description}
                                                </p>
                                            </motion.div>

                                            <motion.div
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.4 }}
                                            >
                                                <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Key Features</h4>
                                                <ul className="space-y-4">
                                                    {service.features.map((feature, idx) => (
                                                        <li key={idx} className="flex items-start">
                                                            <div className={`mt-1 w-1.5 h-1.5 rounded-full ${service.color.replace('text-', 'bg-')} mr-3 flex-shrink-0`} />
                                                            <div>
                                                                <span className="text-white font-semibold text-sm block mb-1">{feature.name}</span>
                                                                <span className="text-gray-400 text-xs leading-relaxed block">{feature.desc}</span>
                                                            </div>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </motion.div>
                                        </div>
                                    </motion.div>
                                )
                            ))}
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
};

export default Services;
