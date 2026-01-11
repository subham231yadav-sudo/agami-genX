import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-[#020205] border-t border-gray-900 pt-16 pb-8 text-gray-400">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

                {/* Brand & Address */}
                <div className="space-y-4">
                    <span className="font-orbitron text-2xl font-bold text-white tracking-widest block">
                        AGAMI <span className="text-neon-blue">GENX</span>
                    </span>
                    <p className="text-sm leading-relaxed">
                        Transforming ordinary vehicles into semi-autonomous machines. Experience the future of driving today.
                    </p>
                    <div className="text-sm pt-2">
                        <p>Ait pune dighi Maharashtra</p>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Quick Links</h3>
                    <ul className="space-y-2 text-sm">
                        <li><a href="/" className="hover:text-neon-blue transition-colors">Home</a></li>
                        <li><a href="/#services" className="hover:text-neon-blue transition-colors">Services</a></li>
                        <li><a href="/#gallery" className="hover:text-neon-blue transition-colors">Before & After</a></li>
                        <li><a href="/pricing" className="hover:text-neon-blue transition-colors">Pricing</a></li>
                    </ul>
                </div>

                {/* Legal */}
                <div>
                    <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Legal</h3>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:text-neon-blue transition-colors">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-neon-blue transition-colors">Terms of Service</a></li>
                        <li><a href="#" className="hover:text-neon-blue transition-colors">Warranty Info</a></li>
                        <li><a href="#" className="hover:text-neon-blue transition-colors">Safety Disclaimer</a></li>
                    </ul>
                </div>

                {/* Contact & Socials */}
                <div>
                    <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Connect</h3>
                    <p className="text-sm mb-4">support@agamigenx.com</p>
                    <div className="flex space-x-4">
                        {/* Social Placeholders */}
                        <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-neon-blue hover:text-black transition-all cursor-pointer">𝕏</div>
                        <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-neon-blue hover:text-black transition-all cursor-pointer">In</div>
                        <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-neon-blue hover:text-black transition-all cursor-pointer">Yt</div>
                    </div>
                </div>

            </div>

            <div className="border-t border-gray-900 pt-8 text-center text-xs text-gray-600">
                <p>&copy; {new Date().getFullYear()} Agami GenX. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
