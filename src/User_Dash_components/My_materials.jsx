import React, { useContext, useEffect, useState } from 'react';
import { FaExternalLinkAlt } from 'react-icons/fa';
import { AuthContext } from '../contex/AuthContex';
import axios from 'axios';
import Loading from '../Components/Loding';

const My_materials = () => {
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { userprofile } = useContext(AuthContext);

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const { data } = await axios(`${import.meta.env.VITE_SERVER_URL}/my-session-details`, {
          params: { email: userprofile?.email }
        });

        const materialsWithLink = data
          .filter(item => item.material)
          .map(item => ({
            id: item._id,
            sessionTitle: item.title || 'Untitled Session',
            materialTitle: item.message || 'Untitled Material',
            link: item.material,
            date: item.uploadedAt,
            image: item.images
          }));

        setMaterials(materialsWithLink);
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
    <div className="min-h-screen bg-gray-50 px-6 py-8">
      <div className="w-full mx-auto">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">My Uploaded Materials</h1>

        {loading ? (
          <p className="text-center text-gray-500"><Loading></Loading></p>
        ) : error ? (
          <p className="text-center text-red-500">{error}</p>
        ) : materials.length === 0 ? (
          <p className="text-center text-gray-600">You haven’t uploaded any materials yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {materials.map((material) => (
              <div
                key={material.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all p-4 flex flex-col"
              >
                {material.image && (
                  <img
                    src={material.image}
                    alt="Material"
                    className="h-40 w-full object-cover rounded-xl mb-4"
                  />
                )}

                <div className="flex-grow">
                  <p className="text-xs text-gray-400 mb-1">Session: <span className="text-sm font-semibold text-gray-700 mb-2">{material.sessionTitle}</span></p>
                  {/* <p ></p> */}

                  <p className="text-xs text-gray-400 mb-1">Message: <span className="text-base font-medium text-gray-800 mb-3">{material.materialTitle}</span></p>
                  {/* <h2 ></h2> */}

                  <a
                    href={material.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-blue-600 hover:underline font-medium"
                  >
                    View Material <FaExternalLinkAlt className="text-xs" />
                  </a>
                </div>

                <p className="mt-4 text-xs text-gray-400 text-right">
                  Uploaded: {new Date(material.date).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default My_materials;
