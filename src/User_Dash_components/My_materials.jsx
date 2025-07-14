import React from 'react';
import { FaExternalLinkAlt } from 'react-icons/fa';

const My_materials = () => {
    // Dummy materials data (replace with real server data)
    const materials = [
        {
            id: 1,
            title: "React Notes PDF",
            link: "https://drive.google.com/file/d/abc123/view",
        },
        {
            id: 2,
            title: "HTML Cheat Sheet Image",
            link: "https://i.imgur.com/xyz456.png",
        },
        {
            id: 3,
            title: "JavaScript Basics (Google Drive)",
            link: "https://drive.google.com/file/d/xyz999/view",
        },
    ];

    return (
        <div className="min-h-screen bg-gray-200 w-full p-6">
            <div className="max-w-5xl mx-auto">
                <h1 className="text-2xl font-semibold text-center text-gray-700 mb-6">My Materials</h1>

                {materials.length === 0 ? (
                    <p className="text-center text-gray-600">You haven’t uploaded any materials yet.</p>
                ) : (
                    <div className="grid gap-4">
                        {materials.map((material) => (
                            <div key={material.id} className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-all">
                                <div className="flex justify-between items-center">
                                    <div>
                                        <h2 className="text-lg font-medium text-gray-800">{material.title}</h2>
                                        <a
                                            href={material.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-sm text-cyan-600 hover:underline flex items-center gap-1 mt-1"
                                        >
                                            View Material <FaExternalLinkAlt className="text-xs" />
                                        </a>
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
