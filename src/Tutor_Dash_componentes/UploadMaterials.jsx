import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../contex/AuthContex';
import axios from 'axios';
import { Link } from 'react-router'; // ✅ ঠিক করা import path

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

    console.log(sessions)
    const aprobesession = sessions.filter(sess => sess.status ==="approved")

    return (
       <div className="p-6 w-full bg-gray-100">
  <h1 className="text-2xl font-semibold mb-4">Upload Materials</h1>

  {loading ? (
    <p>Loading sessions...</p>
  ) : error ? (
    <p className="text-red-500">{error}</p>
  ) : sessions.length === 0 ? (
    <p className="text-gray-500">No sessions added yet.</p>
  ) : (
    <div className="grid grid-cols-1 gap-4">
      {aprobesession.map(sess => (
        <div
          key={sess._id}
          className="bg-white shadow rounded-lg p-4 flex items-center justify-between space-y-4"
        >
          <div>
            <h2 className="text-lg "><span className='text-xl font-bold'>Subject</span>: {sess.title || 'Untitled Session'}</h2>
            {/* <p className="text-sm text-gray-600">Tutor: {sess.tutorName || 'Unknown'}</p> */}
          </div>

          <div className="mt-auto">
            <Link to={`/dashboard/upload/${sess._id}`}>
              <button className="btn btn-success">Upload Materials</button>
            </Link>
          </div>
        </div>
      ))}
    </div>
  )}
</div>

    );
};

export default UploadMaterials;
