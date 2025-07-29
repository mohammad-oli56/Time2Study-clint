import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../contex/AuthContex';
import axios from 'axios';
import Loading from '../Components/Loding';

const MySession = () => {
  const { userprofile } = useContext(AuthContext);
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        setLoading(true);
        const { data } = await axios(`${import.meta.env.VITE_SERVER_URL}/my-session`, {
          params: { email: userprofile?.email }
        });
        setSessions(data);
        setError(null);
      } catch (err) {
        console.error('Error fetching sessions:', err);
        setError('Failed to load sessions');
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
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center text-blue-700">My Sessions</h1>

        {loading && <p className="text-center text-gray-600"><Loading></Loading></p>}
        {error && <p className="text-center text-red-500">{error}</p>}
        {!loading && sessions.length === 0 && (
          <p className="text-center text-gray-500">No sessions found.</p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sessions.map((session, index) => (
            <div key={index} className="bg-white rounded-lg shadow p-5 border">
              <img
                src={session.image || 'https://via.placeholder.com/300x200'}
                alt={session.title}
                className="w-full h-40 object-cover rounded mb-4"
              />
              <h2 className="text-xl font-bold text-gray-800 mb-1">{session.title || 'Untitled Session'}</h2>
              <p className="text-sm text-gray-600 mb-1">
                <strong>Description:</strong> {session.description || 'N/A'}
              </p>
              <p className="text-sm text-gray-600 mb-1">
                <strong>Duration:</strong> {session.duration} hour(s)
              </p>
              <p className="text-sm text-gray-600 mb-1">
                <strong>Fee:</strong> ${session.fee}
              </p>
              <p className="text-sm text-gray-600 mb-1">
                <strong>Class Start:</strong> {session.classStart}
              </p>
              <p className="text-sm text-gray-600 mb-1">
                <strong>Class End:</strong> {session.classEnd}
              </p>
              <p className="text-sm text-gray-600 mb-1">
                <strong>Uploaded:</strong> {new Date(session.uploadedAt).toLocaleString()}
              </p>
              <p className="text-sm text-gray-600 mb-1">
                <strong>Message:</strong> {session.message || 'None'}
              </p>
              {session.material && (
                <p className="text-sm mt-2">
                  <strong>Material: </strong>
                  <a
                    href={session.material}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline"
                  >
                    View Material
                  </a>
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MySession;
