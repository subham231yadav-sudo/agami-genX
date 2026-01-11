"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';

const BookingPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        vehicleModel: '',
        serviceType: 'Full Upgrade',
        date: '',
        message: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Booking Request Received! We will contact you shortly.');
        // In a real app, send data to backend
    };

    return (
        <div className="min-h-screen bg-black text-white pt-24 pb-12 px-4 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full z-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-neon-blue/10 rounded-full blur-[100px]" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-neon-green/10 rounded-full blur-[100px]" />
            </div>

            <div className="max-w-6xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12">

                {/* Left Side: Form */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="bg-gray-900/80 backdrop-blur-md p-8 md:p-12 rounded-3xl border border-gray-800 hover:border-neon-blue/30 transition-colors shadow-2xl"
                >
                    <h1 className="text-4xl font-orbitron font-bold mb-2">Schedule Your <span className="text-neon-green">Evolution</span></h1>
                    <p className="text-gray-400 mb-8">Secure your slot for a complete vehicle transformation or consultation.</p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-neon-blue focus:outline-none focus:ring-1 focus:ring-neon-blue transition-all"
                                    onChange={handleChange}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Phone Number</label>
                                <div className="flex">
                                    <span className="inline-flex items-center px-4 rounded-l-lg border border-r-0 border-gray-700 bg-gray-800/50 text-gray-400">
                                        +91
                                    </span>
                                    <input
                                        type="tel"
                                        name="phone"
                                        required
                                        className="w-full bg-black/50 border border-gray-700 rounded-r-lg px-4 py-3 text-white focus:border-neon-blue focus:outline-none focus:ring-1 focus:ring-neon-blue transition-all"
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                            <input
                                type="email"
                                name="email"
                                required
                                className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-neon-blue focus:outline-none focus:ring-1 focus:ring-neon-blue transition-all"
                                onChange={handleChange}
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Vehicle Model</label>
                                <input
                                    type="text"
                                    name="vehicleModel"
                                    placeholder="e.g. Tata Harrier 2021"
                                    required
                                    className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-neon-blue focus:outline-none focus:ring-1 focus:ring-neon-blue transition-all"
                                    onChange={handleChange}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Service Interest</label>
                                <select
                                    name="serviceType"
                                    className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-neon-blue focus:outline-none focus:ring-1 focus:ring-neon-blue transition-all appearance-none cursor-pointer"
                                    onChange={handleChange}
                                    value={formData.serviceType}
                                >
                                    <option>Full Autonomy Upgrade</option>
                                    <option>Safety Sensor Suite</option>
                                    <option>Cockpit Modernization</option>
                                    <option>Consultation / Assistance</option>
                                    <option>Repair / Maintenance</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Preferred Date</label>
                            <input
                                type="date"
                                name="date"
                                required
                                min={new Date().toISOString().split('T')[0]}
                                className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-neon-blue focus:outline-none focus:ring-1 focus:ring-neon-blue transition-all scheme-dark"
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Additional Requests</label>
                            <textarea
                                name="message"
                                rows={4}
                                className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-neon-blue focus:outline-none focus:ring-1 focus:ring-neon-blue transition-all resize-none"
                                onChange={handleChange}
                            ></textarea>
                        </div>

                        <button type="submit" className="w-full bg-neon-blue text-black font-bold py-4 rounded-xl text-lg hover:bg-white transition-all shadow-[0_0_20px_rgba(0,243,255,0.4)]">
                            Confirm Appointment
                        </button>
                    </form>
                </motion.div>

                {/* Right Side: Info & Assistance */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="flex flex-col justify-center space-y-8"
                >
                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center flex-shrink-0 text-neon-green">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white mb-1">Visit Our Lab</h3>
                                <p className="text-gray-400">Plot 72, Tech City Phase II,<br />Bangalore, Karnataka 560100</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center flex-shrink-0 text-neon-blue">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white mb-1">24/7 Assistance</h3>
                                <p className="text-gray-400">Need urgent help? Call our support line.</p>
                                <p className="text-neon-blue font-bold text-lg mt-1">+91 98765 43210</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center flex-shrink-0 text-purple-400">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white mb-1">Email Support</h3>
                                <p className="text-gray-400">Technical queries & partnership requests.</p>
                                <p className="text-white hover:text-purple-400 transition-colors mt-1 cursor-pointer">support@agamigenx.com</p>
                            </div>
                        </div>
                    </div>

                    {/* Trust Badge */}
                    <div className="bg-gray-800/30 border border-gray-700 p-6 rounded-2xl backdrop-blur-sm">
                        <div className="flex items-center gap-3 mb-4">
                            <span className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></span>
                            <h4 className="font-bold text-emerald-400">Certified Upgrade Center</h4>
                        </div>
                        <p className="text-sm text-gray-500">
                            Our facility is an RTO-approved modification center. All upgrades comply with the Motor Vehicles Act, 1988 (Section 52) amendments for safety retrofitting. We provide full legal documentation for insurance updates.
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default BookingPage;
