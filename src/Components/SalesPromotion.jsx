// src/Components/SalesPromotion.jsx
import React from 'react';

const SalesPromotion = () => {
  return (
    <section className="relative bg-gradient-to-r from-blue-500 to-cyan-400 py-20">
      {/* Decorative badge */}
      <div className="absolute top-0 right-0 mt-4 mr-4 bg-red-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
        Limited Time
      </div>

      <div className="max-w-4xl mx-auto text-center px-6">
        <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-4 drop-shadow-lg">
          Special Promotion!
        </h3>
        <p className="text-lg md:text-xl text-white/90 mb-8 drop-shadow-sm">
          Enroll now and get <span className="font-bold">50% off</span> on all courses. Offer valid until the end of this month.
        </p>
        <button className="btn bg-white text-blue-600 font-bold px-8 py-3 rounded-full shadow-lg hover:bg-blue-50 transform hover:-translate-y-1 transition-all duration-300">
          Claim Offer
        </button>
      </div>

      {/* Optional decorative shape at bottom */}
      <div className="absolute bottom-0 left-0 w-full h-16 bg-white rounded-t-full"></div>
    </section>
  );
};

export default SalesPromotion;
