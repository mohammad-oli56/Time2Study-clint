// src/Components/NewsletterSignup.jsx
import React, { useState } from 'react';
import { AiOutlineMail } from 'react-icons/ai';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const NewsletterSignup = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = () => {
    if (!email) {
      toast.error('Please enter a valid email!');
      return;
    }

    // Here you can send email to backend API
    // axios.post('/subscribe', { email }) etc.

    toast.success(`Subscribed successfully with ${email}!`);
    setEmail('');
  };

  return (
    <section className="bg-gradient-to-r from-blue-100 to-blue-50 py-20">
      <div className="max-w-2xl mx-auto text-center px-6">
        <h3 className="text-4xl font-bold mb-4 text-gray-800">Stay Updated!</h3>
        <p className="mb-8 text-gray-600">
          Subscribe to our newsletter to get the latest courses, offers, and updates directly in your inbox.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <div className="relative w-full sm:w-auto flex-1">
            <AiOutlineMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input input-bordered w-full pl-10 sm:pl-12 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
          </div>
          <button
            onClick={handleSubscribe}
            className="btn btn-primary px-8 py-3 rounded-lg hover:scale-105 transform transition duration-300"
          >
            Subscribe
          </button>
        </div>

        <p className="mt-4 text-gray-500 text-sm">
          We respect your privacy. Unsubscribe at any time.
        </p>
      </div>

      {/* Toast container */}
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

export default NewsletterSignup;
