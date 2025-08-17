// src/Components/PricingPlans.jsx
import React from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const plansData = [
  {
    name: 'Basic',
    price: 20,
    features: ['Access to 5 courses', 'Community Support', 'Basic Analytics'],
  },
  {
    name: 'Standard',
    price: 50,
    features: ['Access to 20 courses', 'Priority Support', 'Advanced Analytics', 'Certificate'],
    recommended: true,
  },
  {
    name: 'Premium',
    price: 100,
    features: ['Unlimited Courses', '1-on-1 Mentorship', 'Premium Support', 'Certificate & Badge'],
  },
];

const PricingPlans = () => {

  const handleChoosePlan = (planName) => {
    toast.success(`You have selected the ${planName} plan!`);
  };

  return (
    <section className="py-16 bg-gray-50">
      <h3 className="text-4xl font-bold text-center mb-12 text-gray-800">Pricing Plans</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-6 lg:px-16 max-w-6xl mx-auto">
        {plansData.map((plan, i) => (
          <div
            key={i}
            className={`bg-white rounded-xl p-6 shadow-lg transform transition hover:scale-105 border-2 flex flex-col justify-between ${
              plan.recommended ? 'border-blue-500' : 'border-transparent'
            }`}
          >
            {plan.recommended && (
              <div className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold inline-block mb-3">
                Recommended
              </div>
            )}
            <div>
              <h4 className="text-2xl font-bold mb-2 text-gray-800">{plan.name}</h4>
              <p className="text-gray-700 mb-4 text-xl font-semibold">${plan.price}/month</p>
              <ul className="text-gray-600 mb-6 list-disc list-inside space-y-1">
                {plan.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
            </div>

            {/* Button always at the bottom */}
            <div className="mt-auto">
              <button
                onClick={() => handleChoosePlan(plan.name)}
                className="btn btn-primary w-full py-3 rounded-lg hover:scale-105 transform transition duration-300"
              >
                Choose Plan
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Toast Container */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
      />
    </section>
  );
};

export default PricingPlans;
