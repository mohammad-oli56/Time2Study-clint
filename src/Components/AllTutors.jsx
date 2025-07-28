import React, {  useEffect, useState } from 'react';
import axios from 'axios';
import { AuthContext } from '../contex/AuthContex';
import Loading from './Loding';

const AllTutors = () => {
  // const {loading}=useContext(AuthContext)
  const [tutors, setTutors] = useState([]);
  const [loading, setLoading] = useState(true);
console.log(tutors)
  useEffect(() => {
    axios.get(`${import.meta.env.VITE_SERVER_URL}/all-userss`)
      .then(res => {
        setTutors(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);
   
 const onlyTutors = tutors.filter(tutor => tutor.role === 'tutor' && tutor.status === 'verified');


  if (loading) return <Loading></Loading>

  return (
    <div className="p-6 min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold text-center mb-6">Our Verified Tutors</h1>

      {onlyTutors.length === 0 ? (
        <p className="text-center text-gray-500">No tutors available at the moment.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {onlyTutors.map(tutor => (
            <div key={tutor._id} className="bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition-all">
              <h2 className="text-xl font-semibold text-blue-700 mb-1">{tutor.name}</h2>
              <p className="text-sm text-gray-600 mb-2">
                <strong>Email:</strong> <a href={`mailto:${tutor.email}`} className="text-blue-500 underline">{tutor.email}</a>
              </p>
              <p className="text-sm"><strong>Status:</strong> {tutor.status}</p>
              <p className="text-sm"><strong>Age:</strong> {tutor.age || 'N/A'}</p>
              <p className="text-sm"><strong>Has Experience:</strong> {tutor.hasExperience === 'yes' ? 'Yes' : 'No'}</p>
              {tutor.hasExperience === 'yes' && (
                <p className="text-sm"><strong>Experience Details:</strong> {tutor.experienceDetails}</p>
              )}
              <p className="text-sm"><strong>Subjects:</strong> {tutor.subjects}</p>
              <p className="text-sm"><strong>Professional Note:</strong> {tutor.professionalNote || 'N/A'}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllTutors;
