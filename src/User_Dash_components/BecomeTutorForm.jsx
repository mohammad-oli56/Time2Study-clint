import React, { useContext, useEffect, useMemo, useState } from 'react';
import { AuthContext } from '../contex/AuthContex';
import { toast } from 'react-toastify';
import axios from 'axios';
import Loading from '../Components/Loding';

const BecomeTutorForm = () => {
  const { userprofile } = useContext(AuthContext);
  const [userr, setUserr] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch users
  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_SERVER_URL}/all-userss`)
      .then(res => {
        setUserr(res.data || []);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  // Find current user from DB
  const owner = useMemo(() => {
    if (Array.isArray(userr)) {
      return userr.find(user => user.email === userprofile?.email);
    }
    return null;
  }, [userr, userprofile]);

  // Form data
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    subjects: '',
    hasExperience: 'no',
    professionalNote: ''
  });

  // Prefill name/email
  useEffect(() => {
    if (userprofile?.email) {
      setFormData(prev => ({
        ...prev,
        name: owner?.name || userprofile.displayName || '',
        email: userprofile.email
      }));
    }
  }, [owner, userprofile]);

  // Handle input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    const age = Number(formData.age);
    if (age < 18 || age > 100) {
      toast.error("Age must be between 18 and 100.");
      return;
    }

    try {
      const res = await axios.patch(
        `${import.meta.env.VITE_SERVER_URL}/become-tutor/${userprofile.email}`,
        formData
      );

      if (res.data.modifiedCount > 0) {
        toast.success("Tutor request submitted successfully!");
      } else {
        toast.info("No changes made.");
      }
    } catch (err) {
      console.error(err);
      toast.error('Failed to send request.');
    }
  };

  return (
    <div className="w-full  mx-auto bg-white p-6 mt-10 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center text-blue-700">Request to Become a Tutor</h2>

      {loading ? (
        <p className="text-center text-gray-500"><Loading></Loading></p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="block font-medium mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              readOnly
              className="input input-bordered w-full bg-gray-100"
            />
          </div>

          <div>
            <label className="block font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              readOnly
              className="input input-bordered w-full bg-gray-100"
            />
          </div>

          <div>
            <label className="block font-medium mb-1">Age</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              min="18"
              max="100"
              className="input input-bordered w-full"
              required
            />
          </div>

          <div>
            <label className="block font-medium mb-1">Subjects of Expertise</label>
            <input
              type="text"
              name="subjects"
              value={formData.subjects}
              onChange={handleChange}
              placeholder="e.g., Math, Physics, English"
              className="input input-bordered w-full"
              required
            />
          </div>

          <div>
            <label className="block font-medium mb-1">Do you have any teaching experience?</label>
            <select
              name="hasExperience"
              value={formData.hasExperience}
              onChange={handleChange}
              className="select select-bordered w-full"
            >
              <option value="no">No</option>
              <option value="yes">Yes</option>
            </select>
          </div>

          <div>
            <label className="block font-medium mb-1">Additional Professional Note</label>
            <textarea
              name="professionalNote"
              value={formData.professionalNote}
              onChange={handleChange}
              className="textarea textarea-bordered w-full"
              rows={3}
              placeholder="Certifications, achievements, or motivations."
            />
          </div>

          <button type="submit" className="btn btn-primary w-full mt-4">
            Submit Request
          </button>
        </form>
      )}
    </div>
  );
};

export default BecomeTutorForm;
