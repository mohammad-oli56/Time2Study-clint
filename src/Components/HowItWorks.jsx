// src/Components/HowItWorks.jsx
import React from 'react';
import { FaBookOpen, FaLaptopCode, FaCertificate } from 'react-icons/fa';

const stepsData = [
  {
    title: 'Choose Course',
    description: 'Browse our wide range of courses and pick the one that suits your learning goals.',
    icon: <FaBookOpen className="text-4xl text-blue-500 mb-4 mx-auto" />,
  },
  {
    title: 'Learn Online',
    description: 'Access interactive lessons, video tutorials, and live sessions from anywhere.',
    icon: <FaLaptopCode className="text-4xl text-blue-500 mb-4 mx-auto" />,
  },
  {
    title: 'Get Certified',
    description: 'Complete the course and receive a verified certificate to showcase your skills.',
    icon: <FaCertificate className="text-4xl text-blue-500 mb-4 mx-auto" />,
  },
];

const HowItWorks = () => {
  return (
    <section className="bg-gradient-to-r from-blue-50 to-white py-20">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h3 className="text-4xl font-bold mb-4 text-gray-800">How It Works</h3>
        <p className="text-gray-600 mb-12 text-lg">
          Our platform is designed to make learning simple, engaging, and effective. Follow these easy steps to get started.
        </p>

        <div className="flex flex-col md:flex-row justify-center items-stretch gap-8">
          {stepsData.map((step, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-8 flex-1 transform hover:scale-105 transition duration-300 flex flex-col"
            >
              <div className="flex flex-col items-center mb-4">
                <span className="bg-blue-100 text-blue-500 font-bold w-12 h-12 flex items-center justify-center rounded-full text-xl mb-3">
                  {index + 1}
                </span>
                {step.icon}
              </div>
              <h4 className="text-2xl font-semibold mb-2 text-gray-800">{step.title}</h4>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
