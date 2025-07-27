import React from 'react';
import animation from '../assets/Online Learning.json';
import Lottie from 'lottie-react'; // ✅ Correct import

const Banner = () => {
    return (
        <section className="bg-gradient-to-r from-[#2D2A85] via-[#9C27B0] to-[#E65100] rounded-b-[6rem]">
            <div className="max-w-6xl mx-auto flex flex-col-reverse lg:flex-row items-center px-5 sm:px-10 lg:px-16 py-12 lg:py-20">

                {/* Text Section */}
                <div className="w-full lg:w-1/2 text-center lg:text-left">
                    <h1 className="text-4xl sm:text-5xl font-extrabold mb-6 text-white leading-tight">
                        Welcome to <span className="text-[#00BCD4]">Time2Study</span>
                    </h1>
                    <p className="text-lg text-[#F5F5F5] mb-8">
                        Discover upcoming events, join the excitement, and be part of an unforgettable sports journey.
                    </p>
                </div>

                {/* Animation Section */}
                <div className="w-full lg:w-1/2 mb-10 lg:mb-0">
                    <Lottie animationData={animation} className="w-full h-full max-h-[500px]" />
                </div>
            </div>
        </section>
    );
};

export default Banner;
