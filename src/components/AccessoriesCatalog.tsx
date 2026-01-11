"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Types
type Category = 'All' | 'Vision & Senses' | 'Cockpit Intelligence' | 'Safety Automation' | 'Exterior Mods';

interface Product {
    id: string;
    title: string;
    category: Category;
    price: string;
    badge: 'RTO Compliant' | 'Track Only';
    image: string; // Using string path for simplicity in this comprehensive file
    description: string;
    specs: string[];
    installTime: string;
}

// Data
const products: Product[] = [
    {
        id: 'guardian-dms',
        title: 'The Guardian DMS',
        category: 'Cockpit Intelligence',
        price: '₹24,999',
        badge: 'RTO Compliant',
        image: '/gif-3.gif',
        description: 'AI-powered driver state monitoring. Detects fatigue, smoking, and phone distraction in real-time.',
        specs: ['Face Tracking', 'Eye-Gaze Analysis', 'Real-time Alerts'],
        installTime: '2 Hours'
    },
    {
        id: 'sensor-fusion',
        title: '360° Sensor Fusion Kit',
        category: 'Vision & Senses',
        price: '₹55,000',
        badge: 'RTO Compliant',
        image: '/sensor-schematic.png',
        description: 'Complete blind-spot elimination using Ultrasonic and Optical sensors.',
        specs: ['Ultrasonic Sensors', 'Optical Cameras', 'fusion-core AI'],
        installTime: '6 Hours'
    },
    {
        id: 'lane-assist',
        title: 'Active Lane Assist HUD',
        category: 'Safety Automation',
        price: '₹32,500',
        badge: 'RTO Compliant',
        image: '/gif-2.gif',
        description: 'Projected guidance lines and safe-distance visualization.',
        specs: ['AR Projection', 'Lane Depature Warning', 'Distance Analysis'],
        installTime: '3 Hours'
    },
    {
        id: 'parking-assistant',
        title: 'Smart Parking Assistant',
        category: 'Safety Automation',
        price: '₹18,999',
        badge: 'RTO Compliant',
        image: '/gif-1.gif',
        description: 'Precision ultrasonic parking aid with collision zones.',
        specs: ['cm-level precision', 'Auto-stop', 'Visual heatmaps'],
        installTime: '4 Hours'
    },
    {
        id: 'nav-os',
        title: 'Nav-OS Infotainment',
        category: 'Cockpit Intelligence',
        price: '₹45,000',
        badge: 'RTO Compliant',
        image: '/autopilot-tech.gif',
        description: 'Upgrade legacy dashboards to a 2025 Smart Cockpit.',
        specs: ['Android Auto / CarPlay', 'Voice AI', 'OTA Updates'],
        installTime: '5 Hours'
    }
];

const categories: Category[] = ['All', 'Vision & Senses', 'Cockpit Intelligence', 'Safety Automation', 'Exterior Mods'];
const manufacturers = ['Tata', 'Mahindra', 'Honda', 'Toyota', 'Hyundai', 'Maruti Suzuki'];
const models: Record<string, string[]> = {
    'Tata': ['Harrier', 'Safari', 'Nexon', 'Altroz'],
    'Mahindra': ['XUV700', 'Scorpio-N', 'Thar'],
    'Honda': ['City', 'Elevate', 'Amaze'],
    'Toyota': ['Fortuner', 'Innova Crysta', 'Hyryder'],
    'Hyundai': ['Creta', 'Verna', 'Tucson'],
    'Maruti Suzuki': ['Grand Vitara', 'Brezza']
};


const AccessoriesCatalog = () => {
    const [selectedMake, setSelectedMake] = useState(manufacturers[0]);
    const [selectedModel, setSelectedModel] = useState(models[manufacturers[0]][0]);
    const [activeCategory, setActiveCategory] = useState<Category>('All');
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

    const filteredProducts = products.filter(p => activeCategory === 'All' || p.category === activeCategory);

    const handleMakeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newMake = e.target.value;
        setSelectedMake(newMake);
        setSelectedModel(models[newMake][0]);
    };

    return (
        <div className="min-h-screen bg-black text-white pt-20">
            {/* Header */}
            <div className="bg-gray-900 border-b border-gray-800 py-12 px-4 text-center">
                <h1 className="text-4xl md:text-5xl font-orbitron font-bold text-white mb-4">
                    Genuine <span className="text-neon-blue">Agami GenX™</span> Upgrades
                </h1>
                <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                    Certified hardware for your specific vehicle model. Enhance safety, vision, and intelligence.
                </p>
            </div>

            {/* Vehicle Selector (Sticky) */}
            <div className="sticky top-20 z-40 bg-black/80 backdrop-blur-md border-b border-neon-blue/30 py-4 px-4 shadow-[0_0_20px_rgba(0,243,255,0.1)]">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="text-neon-blue font-bold uppercase tracking-widest text-sm hidden md:block">
                        Vehicle Compatibility
                    </div>
                    <div className="flex gap-4 w-full md:w-auto">
                        <div className="relative w-full md:w-48">
                            <select
                                value={selectedMake}
                                onChange={handleMakeChange}
                                className="w-full appearance-none bg-gray-900 text-white border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-neon-blue transition-colors cursor-pointer hover:bg-gray-800"
                            >
                                {manufacturers.map(make => <option key={make} value={make}>{make}</option>)}
                            </select>
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-neon-blue">▼</div>
                        </div>
                        <div className="relative w-full md:w-48">
                            <select
                                value={selectedModel}
                                onChange={(e) => setSelectedModel(e.target.value)}
                                className="w-full appearance-none bg-gray-900 text-white border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-neon-blue transition-colors cursor-pointer hover:bg-gray-800"
                            >
                                {models[selectedMake]?.map(model => <option key={model} value={model}>{model}</option>)}
                            </select>
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-neon-blue">▼</div>
                        </div>
                    </div>
                    <div className="text-emerald-400 text-sm font-medium flex items-center gap-2">
                        <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
                        Viewing Compatible Parts
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
                {/* Category Sidebar */}
                <div className="w-full md:w-64 flex-shrink-0">
                    <div className="sticky top-44 space-y-2 flex md:block overflow-x-auto md:overflow-visible pb-4 md:pb-0 gap-2 md:gap-0 no-scrollbar">
                        {categories.map(category => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`w-full text-left px-4 py-3 rounded-lg transition-all whitespace-nowrap md:whitespace-normal ${activeCategory === category
                                    ? 'bg-neon-blue/20 text-neon-blue border border-neon-blue/50 shadow-[0_0_10px_rgba(0,243,255,0.2)]'
                                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Product Grid */}
                <div className="flex-grow">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredProducts.map(product => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                key={product.id}
                                className="group relative bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-neon-blue/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,243,255,0.15)]"
                            >
                                <div className="aspect-video bg-black relative overflow-hidden">
                                    <img
                                        src={product.image}
                                        alt={product.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                                    />
                                    <div className="absolute top-2 right-2">
                                        <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded border backdrop-blur-sm ${product.badge === 'RTO Compliant'
                                            ? 'bg-emerald-900/60 border-emerald-500 text-emerald-400'
                                            : 'bg-red-900/60 border-red-500 text-red-400'
                                            }`}>
                                            {product.badge}
                                        </span>
                                    </div>
                                </div>

                                <div className="p-5">
                                    <div className="text-xs text-neon-blue mb-1">{product.category}</div>
                                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-neon-blue transition-colors">
                                        {product.title}
                                    </h3>
                                    <p className="text-2xl font-orbitron font-bold text-white mb-4">{product.price}</p>

                                    <button
                                        onClick={() => setSelectedProduct(product)}
                                        className="w-full py-2 rounded border border-gray-600 hover:border-neon-blue hover:bg-neon-blue/10 text-white transition-all text-sm font-medium"
                                    >
                                        View Details
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Product Modal */}
            <AnimatePresence>
                {selectedProduct && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
                        onClick={() => setSelectedProduct(null)}
                    >
                        <motion.div
                            layoutId={selectedProduct.id}
                            className="bg-gray-900 border border-gray-700 w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl relative"
                            onClick={e => e.stopPropagation()}
                        >
                            <button
                                onClick={() => setSelectedProduct(null)}
                                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                            >
                                ✕
                            </button>

                            <div className="flex flex-col md:flex-row h-full max-h-[90vh] md:max-h-[600px] overflow-y-auto">
                                {/* Media Side */}
                                <div className="w-full md:w-1/2 bg-black flex items-center justify-center p-8 border-b md:border-b-0 md:border-r border-gray-800">
                                    <img
                                        src={selectedProduct.image}
                                        alt={selectedProduct.title}
                                        className="w-full h-auto object-contain max-h-[400px]"
                                    />
                                </div>

                                {/* Content Side */}
                                <div className="w-full md:w-1/2 p-8">
                                    <div className="mb-6">
                                        <span className="text-neon-blue text-sm font-bold tracking-wider">{selectedProduct.category}</span>
                                        <h2 className="text-3xl font-bold text-white mt-2 mb-4">{selectedProduct.title}</h2>
                                        <p className="text-gray-400 leading-relaxed">
                                            {selectedProduct.description}
                                        </p>
                                    </div>

                                    <div className="space-y-6">
                                        <div>
                                            <h3 className="text-white font-bold mb-3 border-b border-gray-800 pb-2">Technical Specs</h3>
                                            <ul className="space-y-2">
                                                {selectedProduct.specs.map(spec => (
                                                    <li key={spec} className="text-gray-400 flex items-center gap-2">
                                                        <span className="w-1.5 h-1.5 bg-neon-green rounded-full"></span>
                                                        {spec}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="bg-gray-800/50 rounded-lg p-4 flex items-center justify-between">
                                            <div>
                                                <div className="text-xs text-gray-500 uppercase">Estimated Install Time</div>
                                                <div className="text-white font-bold">{selectedProduct.installTime}</div>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-xs text-gray-500 uppercase">Price</div>
                                                <div className="text-xl text-neon-green font-bold">{selectedProduct.price}</div>
                                            </div>
                                        </div>

                                        <button className="w-full py-4 bg-neon-blue/20 hover:bg-neon-blue/30 text-neon-blue border border-neon-blue/50 hover:border-neon-blue rounded-xl font-bold text-lg transition-all shadow-[0_0_20px_rgba(0,243,255,0.2)]">
                                            Add to Upgrade Request
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default AccessoriesCatalog;
