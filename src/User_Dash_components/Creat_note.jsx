import axios from "axios";
import React, { useContext } from "react";
import { toast } from "react-toastify";
import { AuthContext } from "../contex/AuthContex";

const CreateNote = () => {
const {userprofile}=useContext(AuthContext)
//  console.log(userprofile);
  const handleSubmit = async (e) => {
  e.preventDefault();

  const form = e.target;
  const formData = new FormData(form);
  const obj = Object.fromEntries(formData.entries());
 
   obj.email = userprofile?.email;
   obj.date = new Date().toISOString().split("T")[0];

  try {
    const { data } = await axios.post(`${import.meta.env.VITE_SERVER_URL}/create-note`, obj);
   
    console.log(data);

    toast.success("Note submitted successfully!");
    form.reset(); // ✅ Clear form after submit
  } catch (error) {
    console.error("Error submitting note:", error);
    toast.error("Failed to submit note.");
  }
};

  return (
    <div className="flex justify-center items-start pt-6 w-full bg-gray-200 px-4">
      <div className="w-full max-w-2xl bg-white p-6 rounded-2xl shadow-md">
        <h1 className="text-2xl font-semibold text-center mb-6 text-cyan-600">
          Create a New Note
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title Field */}
          <div>
            <label className="block mb-1 font-medium">Title</label>
            <input
              type="text"
              name="title"
              placeholder="Enter note title"
              className="input input-bordered w-full"
              required
            />
          </div>

          {/* Note Field */}
          <div>
            <label className="block mb-1 font-medium">Description</label>
            <textarea
              name="note"
              placeholder="Write your note here..."
              className="textarea textarea-bordered w-full h-32"
              required
            ></textarea>
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              className="btn bg-cyan-600 hover:bg-cyan-700 text-white px-8"
            >
              Submit Note
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateNote;
