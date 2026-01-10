import React from 'react';

const services = [
    {
        title: 'Normal-to-Auto Conversion',
        description: 'Install our Agami AI kit to enable Level 3 semi-autonomous driving capabilities.',
        icon: '🚗',
    },
    {
        title: 'Driving Radar Mapping',
        description: 'Real-time 3D LIDAR mapping ensures your vehicle sees 360 degrees around it.',
        icon: '📡',
    },
    {
        title: 'Emergency Systems',
        description: 'millisecond-response auto-braking and automated SOS calls in critical situations.',
        icon: '🚨',
    },
    {
        title: 'Smart Seatbelts',
        description: 'Biometric sensors monitor vitals and adjust tension for maximum safety.',
        icon: '🛡️',
    },
];

const Services = () => {
    return (
        <section className="py-20 bg-black text-white px-4">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-neon-green/90 shadow-neon-green">
                    Our <span className="text-white">Services</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="group p-6 rounded-xl bg-gray-900 border border-gray-800 hover:border-neon-blue transition-all duration-300 hover:shadow-neon-blue-box"
                        >
                            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-neon-blue group-hover:text-white transition-colors">
                                {service.title}
                            </h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {service.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
