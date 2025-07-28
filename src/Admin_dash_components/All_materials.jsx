import React from 'react';
import { useLoaderData } from 'react-router';
import { FaExternalLinkAlt, FaTrashAlt } from 'react-icons/fa';
import axios from 'axios';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';

const All_materials = () => {
  const data = useLoaderData();
  const [materials, setMaterials] = React.useState([]);

  React.useEffect(() => {
    const filtered = data
      .filter(item => item.material)
      .map(item => ({
        id: item._id,
        sessionTitle: item.title || 'Untitled Session',
        materialTitle: item.message || 'Untitled Material',
        link: item.material,
        date: item.uploadedAt,
        tutorName: item.tutorName,
        email: item.email,
        image: item.image,
      }));

    setMaterials(filtered);
  }, [data]);

  const handleDeleteMaterial = async (_id) => {
    try {
      const res = await axios.patch(`${import.meta.env.VITE_SERVER_URL}/materials-remove/${_id}`);
      if (res.data.success) {
        toast.success("Material removed successfully");
        setMaterials(prev => prev.filter(m => m.id !== _id));
      } else {
        toast.error("Material not found");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 w-full px-4 py-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-blue-800 mb-10">
          All Uploaded Materials
        </h1>

        {materials.length === 0 ? (
          <p className="text-center text-gray-500">No materials uploaded yet.</p>
        ) : (
          <div className="grid gap-6">
            {materials.map(material => (
              <div
                key={material.id}
                className="bg-white rounded-xl shadow-md p-5 flex flex-col md:flex-row gap-5 hover:shadow-lg transition-all"
              >
                {/* Image */}
                <div className="w-full md:w-40 h-40 overflow-hidden rounded-lg border">
                  <img
                    src={material.image || 'https://via.placeholder.com/150'}
                    alt="Material"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="flex-1 space-y-2">
                  <h2 className="text-xl font-semibold text-gray-800">
                    {material.materialTitle}
                  </h2>
                  <p className="text-sm text-gray-600">
                    <strong>Session:</strong> {material.sessionTitle}
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Tutor:</strong> {material.tutorName || 'Unknown'} ({material.email})
                  </p>
                  <p className="text-sm text-gray-400">
                    <strong>Uploaded:</strong>{" "}
                    {material.date ? new Date(material.date).toLocaleString() : 'Unknown'}
                  </p>
                  <a
                    href={material.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-blue-600 hover:underline text-sm"
                  >
                    View Material <FaExternalLinkAlt className="text-xs" />
                  </a>
                </div>

                {/* Delete button */}
                <div className="flex items-start md:items-center justify-end">
                  <button
                    onClick={() => handleDeleteMaterial(material.id)}
                    className="btn btn-sm btn-error flex items-center gap-1"
                  >
                    <FaTrashAlt /> Delete
                  </button>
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
