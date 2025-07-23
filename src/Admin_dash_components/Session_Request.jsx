import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const Session_Request = () => {
  const [allSessions, setAllSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_SERVER_URL}/sessions-allget`)
      .then(res => {
        setAllSessions(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching sessions:', err);
        setLoading(false);
      });
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    try {
      const res = await axios.patch(`${import.meta.env.VITE_SERVER_URL}/sessions-status/${id}`, {
        status: newStatus,
      });

      if (res.data.modifiedCount > 0) {
        setAllSessions(prev =>
          prev.map(session =>
            session._id === id ? { ...session, status: newStatus } : session
          )
        );
      }
       toast.success(`Session ${newStatus === 'approved' ? 'approved' : 'rejected'} successfully!`);
    } catch (err) {
      console.error('Status update failed', err);
    }
  };

  const pendingSessions = allSessions.filter(item => item.status === 'not-approved' || item.status === 'pending');

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-7xl mx-auto px-4 mt-10">
      <h2 className="text-2xl font-bold mb-6 text-center">Pending Tutor Session Requests</h2>

      {pendingSessions.length === 0 ? (
        <p className="text-center text-gray-500">No pending sessions available.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {pendingSessions.map(session => (
            <div
              key={session._id}
              className="border rounded-lg shadow-lg p-4 bg-white flex flex-col justify-between"
            >
              <div>
                <img src={session.image} alt={session.title} className="w-full h-40 object-cover rounded mb-3" />
                <h3 className="text-xl font-semibold mb-2">{session.title}</h3>
                <p><span className="font-semibold">Tutor:</span> {session.tutorName}</p>
                <p><span className="font-semibold">Description:</span> {session.description}</p>
                <p><span className="font-semibold">Fee:</span> {session.fee}৳</p>
                <p><span className="font-semibold">Reg End:</span> {session.regEnd}</p>
                <p className="text-red-500 font-semibold">Status: {session.status}</p>
              </div>

              <div className="flex justify-between mt-4">
                <button
                  onClick={() => handleStatusChange(session._id, 'approved')}
                  className="bg-green-600 text-white px-3 py-1.5 rounded hover:bg-green-700"
                >
                  Approve
                </button>
                <button
                  onClick={() => handleStatusChange(session._id, 'rejected')}
                  className="bg-red-600 text-white px-3 py-1.5 rounded hover:bg-red-700"
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Session_Request;
