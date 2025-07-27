import React, { useContext, useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import Purchse from './Purchse';
import useRole from '../hook/useRole';
import Loading from './Loding';
import { AuthContext } from '../contex/AuthContex';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FcLikePlaceholder } from "react-icons/fc";
import { FcLike } from "react-icons/fc";

const Details = () => {
  const [role, isloading] = useRole();
  const sessiondata = useLoaderData();
  const { userprofile } = useContext(AuthContext);
  const [reviewsList, setReviewsList] = useState([]);
  // const [newReview, setNewReview] = useState("");
  const [likes, setLikes] = useState(false);
  const [totalLikes, setTotalLikes] = useState([]);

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
    image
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
        setLikes(data.likes[0]?.status);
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
      } else {
        toast.warning("Session already booked or something went wrong.");
      }
    } catch (err) {
      console.log(err)
      toast.error("Failed to book free session.");
    }
  };

  // const handleReviewSubmit = async () => {
  //   if (!newReview.trim()) return;

  //   const reviewData = {
  //     sessionId: _id,
  //     name: userprofile.displayName,
  //     email: userprofile.email,
  //     comment: newReview
  //   };

  //   try {
  //     const { data } = await axios.post(`${import.meta.env.VITE_SERVER_URL}/reviews`, reviewData);
  //     if (data.insertedId) {
  //       toast.success("Review submitted!");
  //       setReviewsList(prev => [...prev, reviewData]);
  //       setNewReview('');
  //     }
  //   } catch {
  //     toast.error("Could not submit review");
  //   }
  // };

  const handleLike = async () => {
    setLikes(true);
    try {
      await axios.post(`${import.meta.env.VITE_SERVER_URL}/likes`, {
        sessionId: _id,
        email: userprofile.email,
        status: true
      });
      toast.success("You liked this session!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Already liked or failed");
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
              {role === 'student' && (
                <button
                  onClick={handleLike}
                 disabled={role !== "student" && likes}
                  className='flex items-center '
                >
                  <span className='text-xl mr-2'>{likes ? <p>You like this:</p> : <p>Give like</p>}</span>
                  {likes ? <FcLike size={25} /> : <FcLikePlaceholder size={25} />}
                </button>
              )}
              <p><span className="font-bold">{totalLikes}</span> Student like this</p>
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
                  disabled={role !== 'student'}
                  className="btn bg-orange-500 text-white text-lg w-full hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed"
                  onClick={() => document.getElementById('my_modal_3').showModal()}
                >
                  Purchase Now
                </button>
                {role !== 'student' && (
                  <p className="text-red-500 text-sm">Only students can buy</p>
                )}
                <Purchse session={sessiondata} />
              </>
            ) : (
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

      <div className="max-w-6xl mx-auto mt-10 bg-white shadow-md rounded-xl p-6">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Student Comments</h2>
        <div className="space-y-4">
          {reviewsList.length === 0 ? (
            <p className="text-gray-500">No reviews yet.</p>
          ) : (
            reviewsList.map((review, idx) => (
              <div key={idx} className="bg-gray-100 p-4 rounded">
                <p className="text-gray-700">
                  <strong>{review.name}:</strong> {review.comment}
                </p>
              </div>
            ))
          )}
        </div>
      </div>

      {/* {role === "student" && (
        <div className="max-w-6xl mx-auto mt-6 bg-white shadow-md rounded-xl p-6">
          <h2 className="text-2xl font-bold mb-4 text-gray-800 text-center">Submit Your Comment</h2>
          <div className="flex flex-col items-center">
            <textarea
              value={newReview}
              onChange={e => setNewReview(e.target.value)}
              rows="4"
              placeholder="Write your review here..."
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
            ></textarea>
            <button
              onClick={handleReviewSubmit}
              className="mt-4 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded"
            >
              Submit Review
            </button>
          </div>
        </div>
      )} */}
    </div>
  );
};

export default Details;
