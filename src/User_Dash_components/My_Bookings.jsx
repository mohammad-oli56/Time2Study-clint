import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from "../contex/AuthContex";
import axios from 'axios';
import { Link } from 'react-router';
import Loading from '../Components/Loding';

const My_Bookings = () => {
    const [sessions, setSessions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const { userprofile } = useContext(AuthContext);

    console.log(sessions)

    useEffect(() => {
        const fetchSessions = async () => {
            try {
                const { data } = await axios(`${import.meta.env.VITE_SERVER_URL}/my-session-details`, {
                    params: { email: userprofile?.email }
                });
                setSessions(data);
            } catch (err) {
                setError(err.response?.data?.message || err.message);
            } finally {
                setLoading(false);
            }
        };

        if (userprofile?.email) {
            fetchSessions();
        }
    }, [userprofile]);

    return (
        <div className="min-h-screen w-full bg-gray-100 p-6">
            <div className="w-full max-w-none">
                <h1 className="text-2xl font-semibold mb-6 text-center text-red-700">
                    My Bookings
                </h1>

                {loading ? (
                    <p className="text-center text-gray-500"><Loading></Loading></p>
                ) : error ? (
                    <p className="text-center text-red-500">Error: {error}</p>
                ) : sessions.length === 0 ? (
                    <p className="text-center text-gray-600">You haven't booked any sessions yet.</p>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {sessions.map((booking) => (
                            <div key={booking._id} className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col">
                                {/* Image */}
                                {booking.image && (
                                    <img
                                        src={booking.image}
                                        alt={booking.title}
                                        className="w-full h-40 object-cover"
                                    />
                                )}

                                {/* Card Content */}
                                <div className="flex flex-col flex-1 p-4 justify-between">
                                    <div>
                                        <h2 className="text-lg font-semibold text-gray-800 mb-1">
                                            Session Title: {booking.title || "Session Title"}
                                        </h2>


                                    </div>

                                    {/* Button */}
                                    <div className="mt-4  text-left">
                                        <Link to={`/dashboard/details/${booking._id}`}>
                                            <button className="btn btn-sm btn-outline btn-primary">
                                                Details
                                            </button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                )}
            </div>
        </div>
    );
};

export default My_Bookings;
