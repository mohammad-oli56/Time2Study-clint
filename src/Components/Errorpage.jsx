import React from 'react';
import Lottie from 'lottie-react';
import { Link } from 'react-router';
import Animation from '../assets/error black cone 1.json';

const ErrorPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4 text-center">
      <div className="w-80 md:w-96">
        <Lottie animationData={Animation} loop={true} />
      </div>

    
      <p className="text-gray-600 mb-6">
        Sorry, the page you are looking for doesn’t exist or has been moved.
      </p>

      <Link
        to="/"
        className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition duration-200"
      >
        ⬅ Back to Home
      </Link>
    </div>
  );
};

export default ErrorPage;
