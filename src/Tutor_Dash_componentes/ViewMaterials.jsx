import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../contex/AuthContex';
import Loading from '../Components/Loding';

const ViewMaterials = () => {
  const { userprofile } = useContext(AuthContext);
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        setLoading(true);
        const { data } = await axios(`${import.meta.env.VITE_SERVER_URL}/my-session`, {
          params: { email: userprofile?.email },
        });
        setSessions(data);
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

  // Filter sessions that have material link
  const materialSessions = sessions?.filter(session => session?.material);

  if (loading) return <Loading />;
  if (error) return <p className="text-red-500 text-center">{error}</p>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-center mb-8">Your Uploaded Materials</h2>

      {materialSessions?.length === 0 ? (
        <p className="text-center text-gray-500">No materials found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {materialSessions?.map(session => (
            <div key={session._id} className="bg-white shadow-md rounded-lg p-5 border">
              <img src={session.images} alt={session.title} className="w-full h-40 object-cover rounded mb-3" />
              <h3 className="text-xl font-semibold mb-2">{session.title}</h3>
              <p className="text-sm text-gray-700 mb-1"><strong>Message:</strong> {session.message || 'N/A'}</p>
              <p className="text-sm text-gray-700 mb-1"><strong>Uploaded At:</strong> {new Date(session.uploadedAt).toLocaleString()}</p>
              <p className="text-sm text-gray-700 mb-4">
                <strong>Material:</strong>{' '}
                <a href={session.material} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
                  View Material
                </a>
              </p>
              <div className="flex justify-end">
                <a href={session.material} target="_blank" download className="btn btn-outline btn-sm">Download</a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ViewMaterials;
