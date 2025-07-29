import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../contex/AuthContex';
import axios from 'axios';
import { Link } from 'react-router'; // ✅ fixed import path
import Loading from '../Components/Loding';

const UploadMaterials = () => {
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

  const approvedSessions = sessions.filter(sess => sess.status === 'approved');

  return (
    <div className=" w-full bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-semibold mb-6 text-center text-gray-800">Upload Study Materials</h1>

      {loading ? (
        <p className="text-center text-gray-600"><Loading></Loading></p>
      ) : error ? (
        <p className="text-center text-red-500">{error}</p>
      ) : approvedSessions.length === 0 ? (
        <p className="text-center text-gray-500">No approved sessions to upload materials.</p>
      ) : (
        <div className="grid gap-5 max-w-3xl mx-auto">
          {approvedSessions.map(sess => (
            <div
              key={sess._id}
              className="bg-white shadow rounded-lg p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center"
            >
              <div>
                <p className="text-lg font-medium text-gray-700">Subject: <span className="font-bold">{sess.title}</span></p>
                <p className="text-sm text-gray-500">Session ID: {sess._id}</p>
              </div>

              <Link to={`/dashboard/upload/${sess._id}`}>
                <button className="mt-4 sm:mt-0 btn btn-primary">
                  Upload Materials
                </button>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UploadMaterials;
