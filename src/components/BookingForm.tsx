"use client";
import React, { useState } from 'react';

const BookingForm = () => {
    const [formData, setFormData] = useState({
        carModel: '',
        serviceType: 'Normal-to-Auto Conversion',
        phone: '',
        date: ''
    });
    const [errors, setErrors] = useState<{ [key: string]: string }>({});

    const validate = () => {
        let tempErrors: { [key: string]: string } = {};
        if (!formData.carModel) tempErrors.carModel = "Car Model is required";
        if (!formData.phone) tempErrors.phone = "Phone Number is required";
        else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) tempErrors.phone = "Enter a valid 10-digit phone number";
        if (!formData.date) tempErrors.date = "Date is required";

        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            alert("Booking Confirmed! (Simulation)");
            // Handle actual submission logic here
        }
    };

    return (
        <section className="py-20 bg-gray-900 text-white relative overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-neon-blue/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-neon-green/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

            <div className="max-w-md mx-auto relative z-10 bg-black/50 backdrop-blur-md p-8 rounded-2xl border border-gray-700 shadow-2xl">
                <h2 className="text-3xl font-bold mb-6 text-center text-white">
                    Book an <span className="text-neon-green">Appointment</span>
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Car Model</label>
                        <input
                            type="text"
                            className={`w-full bg-gray-800 border ${errors.carModel ? 'border-red-500' : 'border-gray-700'} rounded-lg px-4 py-2 focus:outline-none focus:border-neon-blue transition-colors text-white`}
                            placeholder="e.g., Tesla Model 3"
                            value={formData.carModel}
                            onChange={(e) => setFormData({ ...formData, carModel: e.target.value })}
                        />
                        {errors.carModel && <p className="text-red-500 text-xs mt-1">{errors.carModel}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Desired Service</label>
                        <select
                            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-neon-blue transition-colors text-white"
                            value={formData.serviceType}
                            onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                        >
                            <option>Normal-to-Auto Conversion</option>
                            <option>Driving Radar Mapping</option>
                            <option>Emergency Systems</option>
                            <option>Smart Seatbelts</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Phone Number</label>
                        <div className="flex">
                            <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-gray-700 bg-gray-800 text-gray-400 text-sm">
                                +91
                            </span>
                            <input
                                type="tel"
                                className={`w-full bg-gray-800 border ${errors.phone ? 'border-red-500' : 'border-gray-700'} rounded-r-lg px-4 py-2 focus:outline-none focus:border-neon-blue transition-colors text-white`}
                                placeholder="99999 99999"
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            />
                        </div>
                        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Preferred Date</label>
                        <input
                            type="date"
                            className={`w-full bg-gray-800 border ${errors.date ? 'border-red-500' : 'border-gray-700'} rounded-lg px-4 py-2 focus:outline-none focus:border-neon-blue transition-colors text-white`}
                            value={formData.date}
                            min={new Date().toISOString().split('T')[0]}
                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        />
                        {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
                    </div>

                    <button type="submit" className="w-full bg-neon-green text-black font-bold py-3 rounded-lg hover:bg-neon-green/90 transition-all shadow-lg shadow-neon-green/50 mt-4">
                        Confirm Booking
                    </button>
                </form>
            </div>
        </section>
    );
};

export default BookingForm;
