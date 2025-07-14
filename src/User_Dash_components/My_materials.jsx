import React, { useContext, useEffect, useState } from 'react';
import { FaExternalLinkAlt } from 'react-icons/fa';
import { AuthContext } from '../contex/AuthContex';
import axios from 'axios';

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

                // Filter and map only those sessions that have uploaded materials
                const materialsWithLink = data
                    .filter(item => item.material)
                    .map(item => ({
                        id: item._id,
                        sessionTitle: item.title || 'Untitled Session',
                        materialTitle: item.message || 'Untitled Material',
                        link: item.material,
                        date: item.uploadedAt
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
    console.log(materials)
    return (
        <div className="min-h-screen bg-gray-100 w-full p-6">
            <div className=" mx-auto">
                <h1 className="text-2xl font-semibold text-center text-gray-700 mb-6">My Materials</h1>

                {loading ? (
                    <p className="text-center text-gray-500">Loading materials...</p>
                ) : error ? (
                    <p className="text-center text-red-500">{error}</p>
                ) : materials.length === 0 ? (
                    <p className="text-center text-gray-600">You haven’t uploaded any materials yet.</p>
                ) : (
                    <div className="grid gap-4">
                        {materials.map((material) => (
                            <div
                                key={material.id}
                                className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-all"
                            >
                                <div className="flex justify-between items-center">
                                    <div>
                                        <p className="text-sm text-gray-500 ">
                                            Session: {material.sessionTitle}
                                        </p>
                                        <h2 className="text-lg font-semibold text-gray-800">Message:
                                            {material.materialTitle}
                                        </h2>
                                        
                                        <a
                                            href={material.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-sm text-cyan-600 hover:underline flex items-center gap-1"
                                        >
                                            View Material <FaExternalLinkAlt className="text-xs" />
                                        </a>
                                        <p className="text-sm text-gray-400">
                                            Uploaded: {new Date(material.date).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default My_materials;
