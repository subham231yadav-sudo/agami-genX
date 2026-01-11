import React from 'react';
import BookingForm from './BookingForm';
import LocationMap from './LocationMap';

const BookAndMap = () => {
    return (
        <section id="booking" className="py-20 bg-black">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                    <BookingForm />
                    <LocationMap />
                </div>
            </div>
        </section>
    );
};

export default BookAndMap;
