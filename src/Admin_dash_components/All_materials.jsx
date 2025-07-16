import React from 'react';
import { useLoaderData } from 'react-router';
import { FaExternalLinkAlt, FaTrashAlt } from 'react-icons/fa';
import axios from 'axios';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';

const All_materials = () => {
  const data = useLoaderData();
  console.log(data);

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
        email: item.email
      }));

    setMaterials(filtered);
  }, [data]);

  

  const handleDeleteMaterial = async (_id) => {
  try {
    const res = await axios.patch(`${import.meta.env.VITE_SERVER_URL}/materials-remove/${_id}`);
    if (res.data.success) {
      toast.success("Material removed successfully");

      // ✅ Remove from local UI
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
    <div className="min-h-screen bg-gray-100 w-full p-6">
      <div className="mx-auto">
        <h1 className="text-3xl font-semibold text-center text-gray-800 mb-8">
          All Uploaded Materials (By Tutors)
        </h1>

        {materials.length === 0 ? (
          <p className="text-center text-gray-600">No materials uploaded yet.</p>
        ) : (
          <div className="grid gap-4">
            {materials.map(material => (
              <div
                key={material.id}
                className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                  <div>
                    <h2 className="text-lg font-bold text-gray-800">
                      Message: {material.materialTitle}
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
                  <div className="mt-4 md:mt-0">
                    <button
                      onClick={() => handleDeleteMaterial(material.id)}
                      className="btn btn-sm btn-error flex items-center gap-1"
                    >
                      <FaTrashAlt /> Delete
                    </button>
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
