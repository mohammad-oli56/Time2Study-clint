import React from 'react';
import animation from '../assets/Hand Loding.json'
import Lottie from 'lottie-react';
const Loading = () => {
    return (
        <div className="bg-gray-100 h-screen flex items-center justify-center">
            <div className="text-2xl font-semibold text-gray-600 animate-pulse">
               <Lottie animationData={animation} className="w-full h-full max-h-[500px]" />
            </div>
        </div>
    );
};

export default Loading;
