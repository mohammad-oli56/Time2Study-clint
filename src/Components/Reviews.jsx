// src/Components/Reviews.jsx
import React from 'react';
import { FaStar, FaRegStar } from 'react-icons/fa';

const reviewsData = [
  {
    name: "Alice Johnson",
    review: "This platform helped me learn efficiently and achieve my goals!",
    rating: 5,
    avatar: "https://i.pravatar.cc/100?img=1",
  },
  {
    name: "Mark Wilson",
    review: "Excellent resources and easy to follow tutorials. Highly recommend!",
    rating: 4,
    avatar: "https://i.pravatar.cc/100?img=2",
  },
  {
    name: "Sophie Lee",
    review: "Amazing support and interactive lessons. I improved so much!",
    rating: 5,
    avatar: "https://i.pravatar.cc/100?img=3",
  },
];

const Reviews = () => {
  return (
    <section className="py-20 bg-gray-50">
      <h3 className="text-4xl font-bold text-center mb-12 text-gray-800">What Our Students Say</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-6 md:px-16">
        {reviewsData.map((review, idx) => (
          <div
            key={idx}
            className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col items-center text-center"
          >
            <img
              src={review.avatar}
              alt={review.name}
              className="w-20 h-20 rounded-full mb-4 object-cover border-2 border-blue-400"
            />
            <p className="text-gray-700 mb-4 italic">"{review.review}"</p>
            
            <div className="flex items-center gap-1 mb-2">
              {[...Array(5)].map((_, i) =>
                i < review.rating ? (
                  <FaStar key={i} className="text-yellow-400" />
                ) : (
                  <FaRegStar key={i} className="text-yellow-400" />
                )
              )}
            </div>

            <span className="font-semibold text-gray-800">{review.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Reviews;
