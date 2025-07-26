import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../contex/AuthContex';

const Reject = () => {
   const { userprofile } = useContext(AuthContext);
  const [allSessions, setAllSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSessions = async () => {
    try {

      const res = await axios(`${import.meta.env.VITE_SERVER_URL}/my-session`, {
        params: { email: userprofile?.email }
      });

      setAllSessions(res.data);


    }


    catch (err) {
      console.error('Failed to fetch sessions', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  const filteredSessions = allSessions.filter(
    item => item.status === 'rejected' || item.status === 'pending'
  );

  const handleAgainRequest = async (id, newStatus) => {
    try {
      await axios.patch(`${import.meta.env.VITE_SERVER_URL}/sessions-status/${id}`, {
        status: newStatus,
      });
      await fetchSessions(); // Refresh after status change
    } catch (err) {
      console.error('Failed to update session status', err);
    }
  };

  if (loading) {
    return <p className="text-center mt-10 text-lg font-semibold">Loading...</p>;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-center my-6">Rejected or Pending Sessions</h2>

      {filteredSessions.length === 0 ? (
        <p className="text-center text-gray-600">No rejected or pending sessions found.</p>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 max-w-screen-2xl mx-auto px-8 md:px-12 lg:px-16 pb-10">
          {filteredSessions.map(session => (
            <div
              key={session._id}
              className="border rounded-xl shadow-md p-5 bg-white hover:shadow-lg transition duration-300"
            >
              <img
                src={session.image}
                alt={session.title}
                className="w-full h-48 object-cover rounded-md mb-4"
              />
              <h3 className="text-xl font-semibold mb-2">{session.title}</h3>
              <p className="text-sm text-gray-600 mb-2">Tutor: {session.tutorName}</p>
              <p className="text-sm text-gray-600 mb-2">Email: {session.email}</p>
              <p className="text-sm text-gray-600 mb-2">Fee: ${session.fee}</p>
              <p className="text-sm text-gray-600 mb-2">Duration: {session.duration} hour(s)</p>
              <p className="text-sm text-gray-600 mb-2">Class Start: {session.classStart}</p>
              <p className="text-sm text-gray-600 mb-2">Class End: {session.classEnd}</p>
              <p className="text-sm text-gray-600 mb-2">Registration: {session.regStart} ➡ {session.regEnd}</p>
              <p className="text-sm text-red-500 font-medium mt-2">Status: {session.status}</p>

              {session.status === 'rejected' && (
                <button
                  onClick={() => handleAgainRequest(session._id, 'pending')}
                  className="mt-4 px-4 py-2 bg-green-200 hover:bg-green-300 text-sm rounded"
                >
                  Re-request
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Reject;
