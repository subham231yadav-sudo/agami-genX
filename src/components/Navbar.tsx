"use client";
import React, { useState } from 'react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const links = [
        { name: 'Home', href: '/' },
        { name: 'Upgrades', href: '/accessories' },
        { name: 'Services', href: '/#services' },
        { name: 'Reviews', href: '/#reviews' },
        { name: 'Pricing', href: '/pricing' },
        { name: 'About Us', href: '/about' },
        { name: 'FAQ', href: '/#faq' },
    ];

    return (
        <nav className="fixed top-0 w-full z-50 bg-black/50 backdrop-blur-lg border-b border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex-shrink-0">
                        <a href="/" className="font-orbitron text-2xl font-bold text-white tracking-widest hover:scale-105 transition-transform">
                            AGAMI <span className="text-neon-blue">GENX</span>
                        </a>
                    </div>

                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            {links.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="text-gray-300 hover:text-neon-blue px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300"
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="hidden md:flex items-center gap-4">
                        <a href="/login" className="text-gray-300 hover:text-white font-medium text-sm tracking-wide hover:underline decoration-neon-blue underline-offset-4 transition-all">
                            LOGIN
                        </a>
                        <a href="/booking" className="bg-neon-green text-black px-6 py-2 rounded-full font-bold hover:bg-neon-green/80 transition-all shadow-[0_0_10px_rgba(10,255,0,0.3)]">
                            Book Now
                        </a>
                    </div>

                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
                        >
                            <span className="sr-only">Open main menu</span>
                            {/* Hamburger Icon */}
                            <svg className={`${isOpen ? 'hidden' : 'block'} h-6 w-6`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                            {/* Close Icon */}
                            <svg className={`${isOpen ? 'block' : 'hidden'} h-6 w-6`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`${isOpen ? 'block' : 'hidden'} md:hidden bg-black/95 backdrop-blur-xl border-b border-gray-800 absolute w-full`}>
                <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                    {links.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className="text-gray-300 hover:text-neon-blue block px-3 py-2 rounded-md text-base font-medium"
                        >
                            {link.name}
                        </a>
                    ))}
                    <a href="/login" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium border-l-2 border-transparent hover:border-neon-blue hover:bg-gray-900">
                        Login
                    </a>
                    <a href="/booking" onClick={() => setIsOpen(false)} className="bg-neon-green text-black block w-full text-center mt-4 px-6 py-3 rounded-md font-bold hover:bg-neon-green/80 transition-all">
                        Book Now
                    </a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
