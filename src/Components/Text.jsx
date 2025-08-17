import React from "react";

const Text = () => {
  return (
    <div className="text-center px-6 md:px-16 lg:px-32 py-12 mb-6 bg-gradient-to-t from-pink-100 to-white rounded-b-[2rem] shadow-sm">
      <h1 className="font-bold text-3xl md:text-4xl lg:text-5xl mb-6 leading-snug">
        Fuel your learning journey with{" "}
        <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent font-extrabold">
          Time2Study
        </span>
      </h1>

      <p className="text-gray-700 text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
        Go beyond passive learning — <span className="font-semibold text-indigo-600">Time2Study</span> empowers students with practical skills they can apply in the real world.  
        Our platform fosters interactive education through hands-on practice, peer discussion, real-time feedback, collaborative sessions, and personalized guidance — all delivered in a seamless and engaging online experience.
      </p>
    </div>
  );
};

export default Text;
