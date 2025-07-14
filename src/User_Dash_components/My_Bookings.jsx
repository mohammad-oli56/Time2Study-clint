import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from "../contex/AuthContex";
import axios from 'axios';

const My_Bookings = () => {
    const [sessions, setSessions] = useState([]); // ✅ empty array initially
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const { userprofile } = useContext(AuthContext);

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
                    <p className="text-center text-gray-500">Loading sessions...</p>
                ) : error ? (
                    <p className="text-center text-red-500">Error: {error}</p>
                ) : sessions.length === 0 ? (
                    <p className="text-center text-gray-600">You haven't booked any sessions yet.</p>
                ) : (
                    <div className="grid gap-4">
                        {sessions.map((booking) => (
                            <div key={booking._id} className="bg-white p-4 rounded-xl shadow-md">
                                <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                                    <div className="space-y-1">
                                        <h2 className="text-lg font-medium text-gray-800">
                                            Tutor: {booking.tutorName || "Unknown"}
                                        </h2>
                                        <p className="text-gray-600">
                                            Subject: {booking.subject || booking.title || "N/A"}
                                        </p>
                                        <p className="text-gray-600">
                                            Date: {booking.date || "Not set"}
                                        </p>
                                        <p className="text-gray-600">
                                            Time: {booking.time || "Not set"}
                                        </p>
                                    </div>
                                    <div className="mt-3 md:mt-0">
                                        <span
                                            className={`px-3 py-1 rounded-full text-sm font-medium ${
                                                booking.status === "Confirmed"
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-yellow-100 text-yellow-700"
                                            }`}
                                        >
                                            {booking.status || "Pending"}
                                        </span>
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
