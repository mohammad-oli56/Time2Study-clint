import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../contex/AuthContex';
import axios from 'axios';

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
    return (
        <div>
            <h1>up load materials</h1>
            {/* <Link>
            <button>

            </button>
            </Link> */}
        </div>
    );
};

export default UploadMaterials;