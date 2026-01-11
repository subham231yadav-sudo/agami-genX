"use client";
import React, { useState, useRef, useEffect } from 'react';

const ComparisonSlider = () => {
    const [sliderValue, setSliderValue] = useState(50);
    const containerRef = useRef<HTMLDivElement>(null);
    const [isResizing, setIsResizing] = useState(false);

    const handleMouseMove = (e: React.MouseEvent | MouseEvent) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
        const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
        setSliderValue(percent);
    };

    const handleTouchMove = (e: React.TouchEvent | TouchEvent) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const x = Math.max(0, Math.min(e.touches[0].clientX - rect.left, rect.width));
        const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
        setSliderValue(percent);
    };

    // Allow clicking or dragging anywhere on the slider
    const handleInteractionStart = (e: React.MouseEvent | React.TouchEvent) => {
        setIsResizing(true);
    };

    const handleInteractionEnd = () => {
        setIsResizing(false);
    };

    useEffect(() => {
        const handleWindowMove = (e: MouseEvent) => {
            if (isResizing) handleMouseMove(e);
        };
        const handleWindowTouchMove = (e: TouchEvent) => {
            if (isResizing) handleTouchMove(e);
        };
        const handleWindowUp = () => setIsResizing(false);

        window.addEventListener('mousemove', handleWindowMove);
        window.addEventListener('touchmove', handleWindowTouchMove);
        window.addEventListener('mouseup', handleWindowUp);
        window.addEventListener('touchend', handleWindowUp);

        return () => {
            window.removeEventListener('mousemove', handleWindowMove);
            window.removeEventListener('touchmove', handleWindowTouchMove);
            window.removeEventListener('mouseup', handleWindowUp);
            window.removeEventListener('touchend', handleWindowUp);
        };
    }, [isResizing]);


    return (
        <section id="gallery" className="py-20 bg-black text-white px-4">
            <div className="max-w-6xl mx-auto text-center mb-12">
                <h2 className="text-3xl md:text-5xl font-bold mb-4">
                    Witness the <span className="text-neon-green">Evolution</span>
                </h2>
                <p className="text-gray-400">Drag to see the transformation from Stock to GenX.</p>
            </div>

            <div
                ref={containerRef}
                className="relative w-full max-w-5xl mx-auto h-[300px] md:h-[500px] rounded-2xl overflow-hidden cursor-ew-resize border-2 border-gray-800 shadow-2xl select-none"
                onMouseDown={handleInteractionStart}
                onTouchStart={handleInteractionStart}
            >
                {/* RIGHT IMAGE (Underneath - Modified) */}
                <div className="absolute inset-0 w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: "url('/slider-right-new.png')" }}>

                    {/* Overlay effects for modded version */}
                    <div className="absolute inset-0 bg-neon-blue/10 mix-blend-overlay"></div>
                </div>

                {/* LEFT IMAGE (On Top - Stock - Clipped) */}
                <div
                    className="absolute inset-0 w-full h-full bg-cover bg-center border-r-2 border-neon-green"
                    style={{
                        clipPath: `inset(0 ${100 - sliderValue}% 0 0)`,
                        backgroundImage: "url('/slider-left-new.png')"
                    }}
                >

                    <div className="absolute inset-0 bg-black/20"></div>
                </div>

                {/* Slider Handle */}
                <div
                    className="absolute top-0 bottom-0 w-1 bg-neon-green cursor-ew-resize z-20 shadow-[0_0_15px_#0aff00]"
                    style={{ left: `${sliderValue}%` }}
                >
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-neon-green rounded-full flex items-center justify-center shadow-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="black" className="w-4 h-4 rotate-90">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 15L12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9" />
                        </svg>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default ComparisonSlider;
