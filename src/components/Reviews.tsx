"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const reviewsData = [
    {
        id: 1,
        name: "Rohan & Ananya",
        car: "Tata Harrier",
        rating: 5,
        quote: "The Blind Spot monitoring saved us on the Mumbai-Pune expressway twice already. Feels like a luxury car now.",
        badge: "Verified Upgrade (Tier 2)",
        image: "/review1.png",
        category: "Safety Tech"
    },
    {
        id: 2,
        name: "The Deshmukh Family",
        car: "Honda City",
        rating: 5,
        quote: "Professional installation. The team explained every sensor and how the legal paperwork works. Very transparent.",
        badge: "Verified Upgrade (Tier 3)",
        image: "/review2.png",
        category: "Full Mods"
    },
    {
        id: 3,
        name: "Vikram Singh",
        car: "Swift Dzire",
        rating: 4.8,
        quote: "I was skeptical about putting AI in an old car, but the ADAS warning system is incredibly accurate. Highly recommend.",
        badge: "Verified Upgrade (Tier 1)",
        image: "/review3.png",
        category: "Safety Tech"
    },
    {
        id: 4,
        name: "Tech Startups Inc.",
        car: "Fleet Innova",
        rating: 5,
        quote: "We retrofitted our entire office fleet. The driver monitoring system (DMS) has reduced our accident risks by 90%.",
        badge: "B2B Partner",
        image: "/review4.png",
        category: "Fleet"
    },
    {
        id: 5,
        name: "Arjun Mehta",
        car: "Hyundai Creta",
        rating: 5,
        quote: "The 360-degree sensor mapping makes parking in tight Pune streets effortless. Totally worth the price.",
        badge: "Verified Upgrade (Tier 2)",
        image: "/review5.png",
        category: "Full Mods"
    }
];

const categories = ["All", "Safety Tech", "Full Mods", "Fleet"];

const StarRating = ({ rating }: { rating: number }) => {
    return (
        <div className="flex space-x-1">
            {[...Array(5)].map((_, i) => (
                <svg
                    key={i}
                    className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-neon-green fill-neon-green' : 'text-gray-600'}`}
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
            ))}
        </div>
    );
};

const Reviews = () => {
    const [filter, setFilter] = useState("All");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    const filteredReviews = filter === "All"
        ? reviewsData
        : reviewsData.filter(r => r.category === filter);

    // Duplicate logic for infinite scroll illusion if items are few, 
    // but here we might just rely on a long track or repeating the list.
    // For a smoother infinite scroll, we usually double the data provided it's enough to fill width.
    const displayReviews = [...filteredReviews, ...filteredReviews, ...filteredReviews];

    return (
        <section id="reviews" className="py-24 bg-[#050510] relative overflow-hidden">
            {/* Trust Stats Bar */}
            <div className="max-w-6xl mx-auto px-4 mb-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center">
                    <div>
                        <h3 className="text-4xl font-bold text-neon-blue mb-2 font-orbitron">4.9/5</h3>
                        <p className="text-gray-400">Average Rating</p>
                    </div>
                    <div>
                        <h3 className="text-4xl font-bold text-neon-green mb-2 font-orbitron">500+</h3>
                        <p className="text-gray-400">Cars Upgraded</p>
                    </div>
                    <div>
                        <h3 className="text-4xl font-bold text-white mb-2 font-orbitron">100%</h3>
                        <p className="text-gray-400">RTO Compliant</p>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 mb-12 text-center">
                <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">
                    The Agami GenX <span className="text-neon-blue">Experience</span>
                </h2>

                {/* Filter Tabs */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 border ${filter === cat
                                ? 'bg-neon-blue/20 border-neon-blue text-neon-blue shadow-[0_0_15px_rgba(0,243,255,0.3)]'
                                : 'bg-transparent border-gray-700 text-gray-400 hover:border-gray-500 hover:text-white'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Infinite Scroll Carousel */}
            <div
                className="relative w-full overflow-hidden"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                <motion.div
                    className="flex gap-8 px-4 w-max"
                    animate={{ x: isHovered ? undefined : ["0%", "-50%"] }} // Pause on hover logic managed by switching animation or using animation controls. simpler: just pause state.
                    // Actually, framer-motion 'animate' prop update might reset position. 
                    // Better approach for continuous scroll pause is using animation controls or specific CSS/state play state.
                    // However, requested "pause the slider". 
                    style={{
                        x: 0, // placeholder, will be overridden by animate
                    }}
                    transition={{
                        x: {
                            repeat: Infinity,
                            repeatType: "loop",
                            duration: 30, // speed
                            ease: "linear",
                        }
                    }}
                // To strictly pause, we can use useAnimation but retaining position is tricky. 
                // A CSS-based scroll with animation-play-state is often more robust for simple hovering.
                // Let's rely on Framer Motion's hover behavior if possible or CSS. 
                // NOTE: Direct framer motion pause isn't trivial without controls. 
                // Let's use properties properly.
                >
                    {/* For simple "pause", we might need to change the style object directly if using framer, 
                         or toggle the animation definition. 
                         Actually, let's keep it simple: Motion value animation.
                     */}
                </motion.div>

                {/* Re-implementing Carousel with CSS for reliable pause-on-hover which is notoriously hard with pure FLIP/Framer motion loop resets */}
                <div className="flex gap-8 w-max animate-scroll hover:[animation-play-state:paused] px-4">
                    {displayReviews.map((review, index) => (
                        <motion.div
                            key={`${review.id}-${index}`}
                            whileHover={{ scale: 1.05 }}
                            className={`w-[350px] md:w-[400px] flex-shrink-0 p-6 rounded-2xl backdrop-blur-md bg-white/5 border transition-colors duration-300 flex flex-col justify-between
                                ${review.rating === 5 ? 'border-neon-green/30 hover:border-neon-green' : 'border-neon-blue/30 hover:border-neon-blue'}
                            `}
                        >
                            <div>
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white/20">
                                        <img src={review.image} alt={review.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg text-white">{review.name}</h4>
                                        <div className="flex items-center gap-2">
                                            <span className="text-xs bg-white/10 px-2 py-0.5 rounded text-gray-300">{review.badge}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="mb-4">
                                    <StarRating rating={review.rating} />
                                </div>
                                <p className="text-gray-300 italic mb-6">"{review.quote}"</p>
                            </div>
                            <div className="flex justify-between items-center mt-auto pt-4 border-t border-white/5">
                                <span className="text-sm text-gray-500 font-mono">{review.car}</span>
                                <div className={`h-2 w-2 rounded-full ${review.rating === 5 ? 'bg-neon-green' : 'bg-neon-blue'}`}></div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Write a Review Button */}
            <div className="text-center mt-16">
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="px-8 py-3 bg-transparent border border-neon-blue text-neon-blue rounded-full font-semibold hover:bg-neon-blue hover:text-black transition-all duration-300 shadow-[0_0_20px_rgba(0,243,255,0.15)] hover:shadow-[0_0_30px_rgba(0,243,255,0.4)]"
                >
                    Write a Review
                </button>
            </div>

            {/* Write Review Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                            onClick={() => setIsModalOpen(false)}
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="relative bg-[#0a0a12] border border-gray-700 rounded-2xl p-8 max-w-lg w-full shadow-2xl"
                        >
                            <h3 className="text-2xl font-bold mb-6 text-white">Share Your Experience</h3>
                            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsModalOpen(false); alert("Thank you for your review!"); }}>
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">Name</label>
                                    <input type="text" className="w-full bg-black/50 border border-gray-700 rounded-lg p-3 text-white focus:border-neon-blue outline-none transition-colors" placeholder="Your Name" />
                                </div>
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">Car Model</label>
                                    <input type="text" className="w-full bg-black/50 border border-gray-700 rounded-lg p-3 text-white focus:border-neon-blue outline-none transition-colors" placeholder="e.g. Tata Nexon" />
                                </div>
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">Review</label>
                                    <textarea className="w-full bg-black/50 border border-gray-700 rounded-lg p-3 text-white focus:border-neon-blue outline-none transition-colors h-32" placeholder="Tell us about your upgrade..." />
                                </div>
                                <button type="submit" className="w-full bg-neon-blue text-black font-bold py-3 rounded-lg hover:shadow-[0_0_20px_rgba(0,243,255,0.4)] transition-all duration-300">
                                    Submit Review
                                </button>
                            </form>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="absolute top-4 right-4 text-gray-500 hover:text-white"
                            >
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            <style jsx global>{`
                @keyframes scroll {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .animate-scroll {
                    animation: scroll 40s linear infinite;
                }
            `}</style>
        </section>
    );
};

export default Reviews;
