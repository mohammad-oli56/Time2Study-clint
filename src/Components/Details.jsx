import React from 'react';
import { useLoaderData } from 'react-router';
import Purchse from './Purchse';
import useRole from '../hook/useRole';
import Loading from './Loding';

const Details = () => {
  const [role, isloading] = useRole()
  const sessiondata = useLoaderData();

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

  if(isloading) return <Loading></Loading>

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
          <div className="mt-6">
            <>
              <button
                disabled={role !== 'customer'}
                className="btn bg-orange-500 text-white text-lg w-full hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed"
                onClick={() => document.getElementById('my_modal_3').showModal()}
              >
                Purchase Now
              </button>

              {role !== 'customer' && (
                <p className="text-red-500 text-sm mt-2">Only students can buy</p>
              )}
            </>

            {/* 🔽 Modal Component Rendered Outside the Button */}
            <Purchse session={sessiondata} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Details;
