import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { toast } from 'react-toastify';
import { AuthContext } from '../contex/AuthContex';
import { FcLike, FcLikePlaceholder } from 'react-icons/fc';

const StudentDetails = () => {
    const { userprofile } = useContext(AuthContext);
    const sessionData = useLoaderData();
    const [reviewsList, setReviewsList] = useState([]);
    const [newReview, setNewReview] = useState('');
    const [likes, setLikes] = useState(false);
    const [totalLikes, setTotalLikes] = useState(0);

    const myreview = reviewsList?.filter(review => review?.email === userprofile?.email);

    const {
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
        email,
        material,
        message,
        uploadedAt,
        images
    } = sessionData;

    useEffect(() => {
        const fetchLikeStatus = async () => {
            try {
                const { data } = await axios.get(`${import.meta.env.VITE_SERVER_URL}/likes/${sessionData._id}`);
                const likedByUser = data.likes.find(like => like.email === userprofile.email);
                setLikes(!!likedByUser);
                setTotalLikes(data.total);
            } catch (error) {
                console.error("Failed to fetch like status:", error);
            }
        };

        if (sessionData?._id && userprofile?.email) {
            fetchLikeStatus();
        }
    }, [sessionData?._id, userprofile?.email]);

    useEffect(() => {
        const fetchReviews = async () => {
            try {
                const { data } = await axios.get(`${import.meta.env.VITE_SERVER_URL}/reviews/${sessionData._id}`);
                setReviewsList(data);
            } catch (err) {
                console.error('Error fetching reviews:', err);
            }
        };

        if (sessionData?._id) {
            fetchReviews();
        }
    }, [sessionData?._id]);

    const handleReviewSubmit = async () => {
        if (!newReview.trim()) return;

        const reviewData = {
            sessionId: sessionData._id,
            name: userprofile.displayName,
            email: userprofile.email,
            comment: newReview,
        };

        try {
            const { data } = await axios.post(`${import.meta.env.VITE_SERVER_URL}/reviews`, reviewData);
            if (data.insertedId) {
                toast.success('Review submitted!');
                setReviewsList(prev => [...prev, reviewData]);
                setNewReview('');
            }
        } catch {
            toast.error('Could not submit review');
        }
    };

    const handleLike = async () => {
        try {
            const { data } = await axios.post(`${import.meta.env.VITE_SERVER_URL}/likes`, {
                sessionId: sessionData._id,
                email: userprofile.email,
                status: true
            });

            if (data.insertedId) {
                setLikes(true);
                setTotalLikes(prev => prev + 1);
                toast.success("You liked this session!");
            }
        } catch (err) {
            toast.error(err.response?.data?.message || "Already liked or failed");
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 py-10 px-4 md:px-8">
            {/* Session Details */}
            <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-md overflow-hidden flex flex-col md:flex-row">
                <div className="md:w-1/2 w-full h-64 md:h-auto">
                    <img src={image} alt={title} className="w-full h-full object-cover object-center" />
                </div>

                <div className="md:w-1/2 w-full p-6 space-y-4">
                    <h2 className="text-3xl font-bold text-gray-800">{title}</h2>
                    <p className="text-gray-700"><strong>Tutor:</strong> {tutorName}</p>
                    <p className="text-gray-700"><strong>Email:</strong> {email}</p>
                    <p className="text-gray-700"><strong>Description:</strong> {description}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-sm text-gray-600">
                        <p><strong>Duration:</strong> {duration} hours</p>
                        <p><strong>Fee:</strong> {fee === 0 ? 'Free' : `৳${fee}`}</p>
                        <p><strong>Reg. Start:</strong> {regStart}</p>
                        <p><strong>Reg. End:</strong> {regEnd}</p>
                        <p><strong>Class Start:</strong> {classStart}</p>
                        <p><strong>Class End:</strong> {classEnd}</p>
                    </div>
                </div>
            </div>

            {/* Material & Message */}
            <div className="max-w-6xl mx-auto mt-6 bg-white shadow-md rounded-xl p-6 space-y-4">
                <h3 className="text-xl font-semibold text-gray-800">Additional Information</h3>

                <p>
                    <strong>Material:</strong>{" "}
                    {material ? (
                        <a
                            href={material}
                            download
                            className="text-blue-600 underline hover:text-blue-800"
                        >
                            ⬇️ Download Material
                        </a>
                    ) : (
                        "Not provided"
                    )}
                </p>

                <p>
                    <strong>Message:</strong> {message || "Not provided"}
                </p>

                {images ? (
                    <div className="space-y-2">
                        <img
                            src={images}
                            alt="Uploaded"
                            className="max-w-xs rounded border border-gray-300"
                        />
                        <div>
                            <a
                                href={images}
                                download
                                className="inline-block bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700"
                            >
                                ⬇️ Download Image
                            </a>
                        </div>
                    </div>
                ) : (
                    <p><strong>Image:</strong> Not provided</p>
                )}

                <p>
                    <strong>Uploaded At:</strong>{" "}
                    {uploadedAt ? new Date(uploadedAt).toLocaleString() : "Not provided"}
                </p>
            </div>

            {/* Submit Review & Like */}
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

                    {!likes ? (
                        <button onClick={handleLike} className="flex items-center mt-4">
                            <span className="text-xl mr-2">Give Like</span>
                            <FcLikePlaceholder size={25} />
                        </button>
                    ) : (
                        <div className="flex items-center mt-4">
                            <FcLike size={25} />
                            <span className="ml-2 text-green-600 font-semibold">You liked this</span>
                        </div>
                    )}

                    <p className="text-gray-600 mt-1">Total Likes: {totalLikes}</p>
                </div>

                {myreview.length > 0 && (
                    <div className="mt-8 w-full">
                        <h3 className="text-xl font-semibold text-gray-800 mb-4">Your Review</h3>
                        <div className="space-y-4">
                            {myreview.map((review, index) => (
                                <div key={index} className="border rounded-lg p-4 bg-gray-50 shadow-sm">
                                    <p className="text-gray-700">
                                        <strong>{review.name}</strong> <span className="text-sm text-gray-500">({review.email})</span>
                                    </p>
                                    <p className="mt-2 text-gray-800">{review.comment}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default StudentDetails;
