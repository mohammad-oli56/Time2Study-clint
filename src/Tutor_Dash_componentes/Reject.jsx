import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { AuthContext } from '../contex/AuthContex';
import Loading from '../Components/Loding';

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
    } catch (err) {
      console.error('❌ Failed to fetch sessions:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userprofile?.email) {
      fetchSessions();
    }
  }, [userprofile?.email]);

  const handleAgainRequest = async (id, newStatus) => {
    try {
      await axios.patch(`${import.meta.env.VITE_SERVER_URL}/sessions-status/${id}`, {
        status: newStatus,
      });
      fetchSessions(); // Refresh data
    } catch (err) {
      console.error('❌ Failed to update session status:', err);
    }
  };

  const filteredSessions = allSessions.filter(
    session => session.status === 'rejected' || session.status === 'pending'
  );

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="max-w-screen-2xl mx-auto px-4 sm:px-8 lg:px-16 pb-10">
      <h2 className="text-2xl font-bold text-center my-6">Rejected or Pending Sessions</h2>

      {filteredSessions.length === 0 ? (
        <p className="text-center text-gray-600">No rejected or pending sessions found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
              <p className="text-sm text-gray-600 mb-1">Tutor: {session.tutorName}</p>
              <p className="text-sm text-gray-600 mb-1">Email: {session.email}</p>
              <p className="text-sm text-gray-600 mb-1">Fee: ${session.fee}</p>
              <p className="text-sm text-gray-600 mb-1">Duration: {session.duration} hour(s)</p>
              <p className="text-sm text-gray-600 mb-1">Class: {session.classStart} ➡ {session.classEnd}</p>
              <p className="text-sm text-gray-600 mb-1">Registration: {session.regStart} ➡ {session.regEnd}</p>
              <p className={`text-sm font-medium mt-2 ${session.status === 'rejected' ? 'text-red-500' : 'text-yellow-600'}`}>
                Status: {session.status}
              </p>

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
