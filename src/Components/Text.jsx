import React from 'react';

const Text = () => {
    return (
        <div className='text-center px-30 py-15 mb-2.5 bg-linear-to-t from-pink-100 to-white rounded-b-4xl'>
            <h1 className="font-bold text-4xl mb-4">
                Fuel your learning journey with{" "}
                <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent text-5xl font-bold">
                    Time2Study
                </span>
            </h1>

            <p>Go beyond passive learning — Time2Study empowers students with practical skills they can apply in the real world. Our platform fosters interactive education through hands-on practice, peer discussion, real-time feedback, collaborative sessions, and personalized guidance — all delivered in a seamless and engaging online experience.</p>
        </div>
    );
};

export default Text;