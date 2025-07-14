import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../contex/AuthContex';
import axios from 'axios';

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
      <div className="w-full max-w-3xl mx-auto">
        <h1 className="text-2xl font-semibold mb-6 text-center text-blue-700">My Sessions</h1>

        {loading && <p className="text-center text-gray-600">Loading sessions...</p>}
        {error && <p className="text-center text-red-500">{error}</p>}

        {!loading && sessions.length === 0 && (
          <p className="text-center text-gray-500">No sessions found.</p>
        )}

        <ul className="space-y-4">
          {sessions.map((session, index) => (
            <li key={index} className="p-4 bg-white rounded-lg shadow">
              <h2 className="text-lg font-bold text-gray-800">{session.title || 'Untitled Session'}</h2>
              <p className="text-sm text-gray-600">Date: {new Date(session.date).toLocaleDateString()}</p>
              {/* Add other session details here */}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default MySession;
