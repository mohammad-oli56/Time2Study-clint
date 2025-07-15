import React, { useContext, useState } from 'react';
import { AuthContext } from '../contex/AuthContex';
import { toast } from 'react-toastify';
import axios from 'axios';

const BecomeTutorForm = () => {
  const { userprofile } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    name: userprofile?.displayName || '',
    email: userprofile?.email || '',
    age: '',
    subjects: '',
    hasExperience: 'no',
   
    professionalNote: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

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

//   console.log(formData)

  return (
    <div className="w-full mx-auto bg-white p-6 mt-10 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-center text-blue-700">Request to Become a Tutor</h2>
      <form onSubmit={handleSubmit} className="space-y-4">

        <div>
          <label className="block font-medium mb-1">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            readOnly
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            readOnly
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Age</label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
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

        {/* {formData.hasExperience === 'yes' && (
          <div>
            <label className="block font-medium mb-1">Please describe your experience</label>
            <textarea
              name="experienceDetails"
              value={formData.experienceDetails}
              onChange={handleChange}
              className="textarea textarea-bordered w-full"
              rows={3}
              placeholder="Where, when, how long, what you taught, etc."
            />
          </div>
        )} */}

        <div>
          <label className="block font-medium mb-1">Additional Professional Note</label>
          <textarea
            name="professionalNote"
            value={formData.professionalNote}
            onChange={handleChange}
            className="textarea textarea-bordered w-full"
            rows={3}
            placeholder="Any certifications, achievements, or motivations."
          />
        </div>

        <button type="submit" className="btn btn-primary w-full mt-4">
          Submit Request
        </button>
      </form>
    </div>
  );
};

export default BecomeTutorForm;
