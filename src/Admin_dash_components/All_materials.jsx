import React from 'react';
import { useLoaderData } from 'react-router';
import { FaExternalLinkAlt } from 'react-icons/fa';

const All_materials = () => {
  const data = useLoaderData();
  console.log(data);

  const materialsWithLink = data
    .filter(item => item.material)
    .map(item => ({
      id: item._id,
      sessionTitle: item.title || 'Untitled Session',
      materialTitle: item.message || 'Untitled Material',
      link: item.material,
      date: item.uploadedAt,
      tutorName: item.tutorName,
      email: item.email
    }));

  return (
    <div className="min-h-screen bg-gray-100 w-full p-6">
      <div className=" mx-auto">
        <h1 className="text-3xl font-semibold text-center text-gray-800 mb-8">
          All Uploaded Materials (By Tutors)
        </h1>

        {materialsWithLink.length === 0 ? (
          <p className="text-center text-gray-600">No materials uploaded yet.</p>
        ) : (
          <div className="grid gap-4">
            {materialsWithLink.map(material => (
              <div
                key={material.id}
                className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                  <div>
                    <h2 className="text-lg font-bold text-gray-800">Message: {material.materialTitle}
                    </h2>
                    <p className="text-sm text-gray-600">Session: {material.sessionTitle}</p>
                    <p className="text-sm text-gray-500">
                      Tutor: {material.tutorName || 'Unknown'} ({material.email})
                    </p>
                    <p className="text-sm text-gray-400">
                      Uploaded: {material.date ? new Date(material.date).toLocaleString() : 'Unknown'}
                    </p>
                    <a
                      href={material.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 mt-2 text-blue-600 hover:underline text-sm"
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

export default All_materials;
