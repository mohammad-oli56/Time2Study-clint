import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Loading from './Loding';

const AllTutors = () => {
  const [tutors, setTutors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  axios
    .get(`${import.meta.env.VITE_SERVER_URL}/all-userss`)
    .then(res => {
      // Check if data is array
      if (Array.isArray(res.data)) {
        setTutors(res.data);
      } else if (Array.isArray(res.data.users)) {
        setTutors(res.data.users);
      } else {
        console.error("Expected array but got:", res.data);
        setTutors([]); // fallback to empty array
      }
      setLoading(false);
    })
    .catch(err => {
      console.error("Error fetching tutors:", err);
      setTutors([]); // fallback
      setLoading(false);
    });
}, []);

  const onlyTutors = tutors.filter(
    tutor => tutor.role === 'tutor' && tutor.status === 'verified'
  );

  if (loading) return <Loading />;

  return (
    <div className="p-6 min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold text-center mb-6">Our Verified Tutors</h1>

      {onlyTutors.length === 0 ? (
        <p className="text-center text-gray-500">No tutors available at the moment.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {onlyTutors.map(tutor => (
            <div
              key={tutor._id}
              className="bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition-all flex items-start gap-4"
            >
              {/* Left: Image */}
              <div className="w-32 h-32 flex-shrink-0">
                <img
                  src={tutor.image || 'https://via.placeholder.com/150'}
                  alt={tutor.name}
                  className="w-full h-full object-cover rounded-lg border"
                />
              </div>

              {/* Right: Tutor Info */}
              <div className="flex-1">
                <h2 className="text-xl font-semibold text-blue-700 mb-1">{tutor.name}</h2>
                <p className="text-sm text-gray-600 mb-1">
                  <strong>Email:</strong>{' '}
                  <a href={`mailto:${tutor.email}`} className="text-blue-500 underline">
                    {tutor.email}
                  </a>
                </p>
                <p className="text-sm mb-1">
                  <strong>Status:</strong> {tutor.status}
                </p>
                <p className="text-sm mb-1">
                  <strong>Age:</strong> {tutor.age || 'N/A'}
                </p>
                <p className="text-sm mb-1">
                  <strong>Has Experience:</strong> {tutor.hasExperience === 'yes' ? 'Yes' : 'No'}
                </p>
                {tutor.hasExperience === 'yes' && (
                  <p className="text-sm mb-1">
                    <strong>Experience Details:</strong> {tutor.experienceDetails}
                  </p>
                )}
                <p className="text-sm mb-1">
                  <strong>Subjects:</strong> {tutor.subjects}
                </p>
                <p className="text-sm mb-1">
                  <strong>Professional Note:</strong> {tutor.professionalNote || 'N/A'}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllTutors;
