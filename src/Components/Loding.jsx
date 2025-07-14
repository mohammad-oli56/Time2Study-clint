import React from 'react';

const Loading = () => {
    return (
        <div className="bg-gray-100 h-screen flex items-center justify-center">
            <div className="text-2xl font-semibold text-gray-600 animate-pulse">
                Loading...
            </div>
        </div>
    );
};

export default Loading;
