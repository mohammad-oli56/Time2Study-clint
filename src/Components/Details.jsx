import React, { useContext } from 'react';
import { useLoaderData } from 'react-router';
import Purchse from './Purchse';
import useRole from '../hook/useRole';
import Loading from './Loding';
import { AuthContext } from '../contex/AuthContex';
import axios from 'axios';
import { toast } from 'react-toastify';

const Details = () => {
  const [role, isloading] = useRole()
  const sessiondata = useLoaderData();
  const { userprofile } = useContext(AuthContext);
  const {
    _id,
    classEnd,
    tutorName,
    title,
    reviews,
    regStart,
    regEnd,
    rating,
    fee,
    duration,
    description,
    classStart,
    image
  } = sessiondata;

  if (isloading) return <Loading></Loading>

  const handleFreeOrder = async () => {
    try {
      const orderData = {
        name: userprofile.displayName,
        email: userprofile.email,
        image: userprofile.photoURL,
        sessionId: _id,
        price: 0, // Ensure free order is marked clearly
        tutorName,
        title,
        status: 'free' // (optional) mark as free booking
      };

      const { data } = await axios.post(
        `${import.meta.env.VITE_SERVER_URL}/order`,
        orderData
      );

      console.log(data);

      if (data.insertedId) {
        toast.success("Free session booked successfully!");
      } else {
        toast.warning("Session already booked or something went wrong.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to book free session.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-xl p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Side - Image */}
        <div className="flex flex-col items-center">
          <img
            src={image}
            alt="Session"
            className="w-70 object-cover rounded-lg"
          />
        </div>

        {/* Right Side - Info */}
        <div className="flex flex-col justify-between">
          <div className="space-y-3">
            <h1 className="text-3xl font-bold text-gray-800">{title}</h1>
            <p className="text-gray-700">{description}</p>

            <div className="text-gray-600 space-y-1 text-sm">
              <p><span className="font-semibold">Tutor:</span> {tutorName}</p>
              <p><span className="font-semibold">Rating:</span> ⭐ {rating}</p>
              <p><span className="font-semibold">Duration:</span> {duration} hours</p>
              <p><span className="font-semibold">Class Time:</span> {classStart} → {classEnd}</p>
              <p><span className="font-semibold">Registration:</span> {regStart} → {regEnd}</p>
              {reviews && <p><span className="font-semibold">Reviews:</span> {reviews}</p>}
            </div>

            <p className="text-2xl font-bold text-green-600 mt-4">Fee: {fee} ৳</p>
          </div>

          {/* Purchase Button */}
          <div className="mt-6 space-y-2">
            {/* Paid session: show purchase button for students only */}
            {fee > 0 && (
              <>
                <button
                  disabled={role !== 'student'}
                  className="btn bg-orange-500 text-white text-lg w-full hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed"
                  onClick={() => document.getElementById('my_modal_3').showModal()}
                >
                  Purchase Now
                </button>
                {role !== 'student' && (
                  <p className="text-red-500 text-sm">Only students can buy</p>
                )}
                {/* You can show modal component or hidden <Purchse /> here if necessary */}
                <Purchse session={sessiondata} />
              </>
            )}

            {/* Free session: show disabled-style free button */}
            {fee === 0 && (
              <button
                onClick={handleFreeOrder}
                className="bg-green-500 hover:bg-green-600 text-white font-semibold px-4 py-2 w-full rounded transition"
                title="Free to book"
              >
                Book This Free Session
              </button>
            )}

          </div>

        </div>
      </div>
    </div>
  );
};

export default Details;
