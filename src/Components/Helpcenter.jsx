import React from 'react';

const Helpcenter = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-6">Welcome to the Time2Study Help Center</h1>
      <p className="text-center text-gray-600 mb-8">
        Need assistance? We're here to help you make the most of your learning experience.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white shadow-md p-6 rounded-xl">
          <h2 className="text-xl font-semibold mb-2">📚 Course Help</h2>
          <p>If you're having trouble accessing or understanding a course, please check the course FAQ or contact your tutor.</p>
        </div>

        <div className="bg-white shadow-md p-6 rounded-xl">
          <h2 className="text-xl font-semibold mb-2">💳 Payment & Subscription</h2>
          <p>Need help with payment issues, invoices, or refunds? Visit the billing section or reach out to our support team.</p>
        </div>

        <div className="bg-white shadow-md p-6 rounded-xl">
          <h2 className="text-xl font-semibold mb-2">🔐 Account & Login</h2>
          <p>Forgot your password? Can't log in? Visit the login help page or reset your password from the login screen.</p>
        </div>

        <div className="bg-white shadow-md p-6 rounded-xl">
          <h2 className="text-xl font-semibold mb-2">📥 Contact Support</h2>
          <p>Still need help? Email us at <a href="mailto:support@time2study.com" className="text-blue-500 underline">support@time2study.com</a> and we'll get back to you within 24 hours.</p>
        </div>
      </div>
    </div>
  );
};

export default Helpcenter;
