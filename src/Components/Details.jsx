import React, { useContext, useEffect, useState } from 'react';
import { useLoaderData, useNavigate, useLocation } from 'react-router';
import Purchse from './Purchse';
import useRole from '../hook/useRole';
import Loading from './Loding';
import { AuthContext } from '../contex/AuthContex';
import axios from 'axios';
import { toast } from 'react-toastify';

const Details = () => {
  const [role, isloading] = useRole();
  const sessiondata = useLoaderData();
  const { userprofile } = useContext(AuthContext);
  const [reviewsList, setReviewsList] = useState([]);
  const [totalLikes, setTotalLikes] = useState([]);

  const navigate = useNavigate();
  const location = useLocation();

  const {
    _id,
    classEnd,
    tutorName,
    title,
    regStart,
    regEnd,
    fee,
    duration,
    description,
    classStart,
    image,
    rating
  } = sessiondata;

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_SERVER_URL}/reviews/${_id}`);
        setReviewsList(res.data);
      } catch (err) {
        console.error("Failed to fetch reviews", err);
      }
    };
    fetchReviews();
  }, [_id]);

  useEffect(() => {
    const fetchLikes = async () => {
      try {
        const { data } = await axios.get(`${import.meta.env.VITE_SERVER_URL}/likes/${_id}`);
        setTotalLikes(data.total);
      } catch (err) {
        console.error("Failed to load likes", err);
      }
    };
    if (_id && userprofile?.email) {
      fetchLikes();
    }
  }, [_id, userprofile?.email]);

  if (isloading) return <Loading />;

  const handleFreeOrder = async () => {
    try {
      const orderData = {
        name: userprofile.displayName,
        email: userprofile.email,
        image: userprofile.photoURL,
        sessionId: _id,
        price: 0,
        tutorName,
        title,
        status: 'free'
      };

      const { data } = await axios.post(`${import.meta.env.VITE_SERVER_URL}/order`, orderData);

      if (data.insertedId) {
        toast.success("Free session booked successfully!");
        navigate('/dashboard/mybookings');
      } else if (data.message === 'Order already exists') {
        toast.warning("You've already booked this session.");
      } else {
        toast.error("Something went wrong while booking.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to book free session.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-xl p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex justify-center items-center">
          <img src={image} alt="Session" className="w-full max-w-md object-cover rounded-lg" />
        </div>

        <div className="flex flex-col justify-between">
          <div className="space-y-3">
            <h1 className="text-3xl font-bold text-gray-800">{title}</h1>
            <p className="text-gray-700">{description}</p>

            <div className="text-gray-600 space-y-1 text-sm">
              <p><span className="font-semibold">Tutor:</span> {tutorName}</p>
              <p><span className="font-bold">{totalLikes}</span> Student like this</p>
              <p>
                <span className="font-semibold">Rating:</span>{" "}
                {rating ? (
                  <span className="ml-1">
                    {[...Array(5)].map((_, i) => (
                      <span key={i}>{i < Math.round(rating) ? '⭐' : '☆'}</span>
                    ))}
                    <span className="ml-2 text-gray-500 text-xs">({rating} / 5)</span>
                  </span>
                ) : (
                  'Not rated yet'
                )}
              </p>
              <p><span className="font-semibold">Duration:</span> {duration} hours</p>
              <p><span className="font-semibold">Class Time:</span> {classStart} → {classEnd}</p>
              <p><span className="font-semibold">Registration:</span> {regStart} → {regEnd}</p>
            </div>

            <p className="text-2xl font-bold text-green-600 mt-4">Fee: {fee} ৳</p>
          </div>

          <div className="mt-6 space-y-2">
            {fee > 0 ? (
              <>
                <button
                  onClick={() => {
                    if (!userprofile?.email) {
                      navigate('/login', { state: { from: location } }); // Redirect back after login
                    } else if (role === 'student') {
                      document.getElementById('my_modal_3').showModal(); // Open modal
                    }
                  }}
                  className="btn bg-orange-500 text-white text-lg w-full hover:bg-orange-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={userprofile?.email && role !== 'student'}
                >
                  Purchase Now
                </button>

                {/* Only show warning if user is logged in but not student */}
                {userprofile?.email && role !== 'student' && (
                  <p className="text-red-500 text-sm mt-1">Only students can buy</p>
                )}

                {/* Modal component */}
                <Purchse session={sessiondata} />
              </>
            ) : (
              <>
                <button
                  onClick={() => {
                    if (!userprofile?.email) {
                      navigate('/login', { state: { from: location } });
                    } else if (role === 'student') {
                      handleFreeOrder();
                    }
                  }}
                  disabled={userprofile?.email && role !== 'student'}
                  className="bg-green-500 hover:bg-green-600 text-white font-semibold px-4 py-2 w-full rounded transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {userprofile?.email ? 'Book This Free Session' : 'Login to Book'}
                </button>
                {role !== 'student' && userprofile?.email && (
                  <p className="text-red-500 text-sm mt-1">Only students can book free sessions</p>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-10 bg-white shadow-md rounded-xl p-6">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Student Comments</h2>
        <div className="space-y-4">
          {reviewsList.length === 0 ? (
            <p className="text-gray-500">No reviews yet.</p>
          ) : (
            reviewsList.map((review, idx) => (
              <div key={idx} className="bg-gray-100 p-4 rounded">
                <p className="text-gray-700">
                  <strong>{review.email}:</strong> {review.comment}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Details;
