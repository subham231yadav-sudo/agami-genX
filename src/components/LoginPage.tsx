"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [focusedInput, setFocusedInput] = useState<string | null>(null);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock login
        console.log("Login attempt", email);
    };

    return (
        <div className="min-h-screen bg-black text-white flex items-center justify-center relative overflow-hidden pt-32 pb-12 px-4">
            {/* Elegant Background */}
            <div className="absolute inset-0 z-0 overflow-hidden">
                {/* Fluid Gradient Mesh */}
                <div className="absolute top-0 right-0 w-[80vw] h-[80vw] bg-gradient-to-br from-neon-blue/20 to-purple-900/20 rounded-full blur-[120px] translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 left-0 w-[60vw] h-[60vw] bg-gradient-to-tr from-neon-green/10 to-emerald-900/10 rounded-full blur-[100px] -translate-x-1/3 translate-y-1/3"></div>
            </div>

            <div className="w-full max-w-5xl relative z-10 flex flex-col md:flex-row bg-gray-900/40 backdrop-blur-2xl rounded-3xl overflow-hidden border border-white/10 shadow-2xl">

                {/* Left Side: Visuals */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="w-full md:w-1/2 relative bg-black/60 p-12 flex flex-col justify-between overflow-hidden"
                >
                    <div className="absolute inset-0">
                        <img src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2069&auto=format&fit=crop" alt="Abstract Tech" className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-1000" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                    </div>

                    <div className="relative z-10">
                        <div className="mb-6">
                            <span className="w-12 h-1 bg-neon-blue block mb-4"></span>
                            <h2 className="text-3xl font-bold font-orbitron mb-2">Future Ready</h2>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                Experience the seamless integration of AI and automotive engineering. Your journey to autonomy begins here.
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Right Side: Login Form */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="w-full md:w-1/2 p-10 md:p-14 flex flex-col justify-center"
                >
                    <div className="mb-10">
                        <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
                        <p className="text-gray-400 text-sm">Please sign in to your Agami GenX account.</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="relative group">
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                onFocus={() => setFocusedInput('email')}
                                onBlur={() => setFocusedInput(null)}
                                className="peer w-full bg-transparent border-b border-gray-600 py-3 text-white placeholder-transparent focus:outline-none focus:border-neon-blue transition-colors"
                                placeholder="Email Address"
                            />
                            <label className={`absolute left-0 transition-all duration-300 pointer-events-none ${focusedInput === 'email' || email ? '-top-4 text-xs text-neon-blue' : 'top-3 text-gray-500 text-sm'
                                }`}>
                                Email Address
                            </label>
                        </div>

                        <div className="relative group">
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                onFocus={() => setFocusedInput('password')}
                                onBlur={() => setFocusedInput(null)}
                                className="peer w-full bg-transparent border-b border-gray-600 py-3 text-white placeholder-transparent focus:outline-none focus:border-neon-blue transition-colors"
                                placeholder="Password"
                            />
                            <label className={`absolute left-0 transition-all duration-300 pointer-events-none ${focusedInput === 'password' || password ? '-top-4 text-xs text-neon-blue' : 'top-3 text-gray-500 text-sm'
                                }`}>
                                Password
                            </label>
                            <a href="#" className="absolute right-0 top-3 text-xs text-gray-500 hover:text-white transition-colors">Forgot?</a>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-white text-black font-bold py-4 rounded-full mt-6 hover:bg-neon-blue hover:text-black transition-all shadow-lg hover:shadow-[0_0_20px_rgba(0,243,255,0.4)]"
                        >
                            Sign In
                        </button>
                    </form>

                    <div className="mt-10 text-center">
                        <p className="text-gray-500 text-sm">
                            Don't have an account? <Link href="/booking" className="text-white hover:text-neon-blue font-bold ml-1 transition-colors">Register Now</Link>
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default LoginPage;
