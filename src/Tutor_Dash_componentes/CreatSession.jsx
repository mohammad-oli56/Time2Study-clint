'use client';

import { useContext } from "react";
import { AuthContext } from "../contex/AuthContex";
import axios from "axios";
import { imageUpload } from "../api/utils";
import { toast } from "react-toastify";

const CreatSession = () => {
  const { userprofile } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;
    const title = form?.title?.value;
    const tutorName = form?.tutorName?.value;
    const description = form?.description?.value;
    const regStart = form?.regStart?.value;
    const regEnd = form?.regEnd?.value;
    const classStart = form?.classStart?.value;
    const classEnd = form?.classEnd?.value;
    const duration = form?.duration?.value;
    const feeRaw = form?.fee?.value;
    const rating = form?.rating?.value
    const reviewImage = form?.image?.files[0];

    const imageurl = await imageUpload(reviewImage);
    if (!imageurl) {
      alert("Image upload failed!");
      return;
    }

    let fee = 0;
    const feeValue = feeRaw.trim().toLowerCase();
    if (feeValue === "free") {
      fee = 0;
    } else {
      const numericFee = parseFloat(feeValue.replace(/[^\d.]/g, ""));
      fee = isNaN(numericFee) ? 0 : numericFee;
    }

    const sessionData = {
      title,
      tutorName,
      description,
      regStart,
      regEnd,
      classStart,
      classEnd,
      duration,
      rating,
      fee,
      image: imageurl,
      email: userprofile?.email,
      status: "pending"
    };

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_SERVER_URL}/sessions-add`,
        sessionData
      );
      console.log("Server response:", response.data);
      toast.success("Session added successfully!");
      form.reset();
    } catch (error) {
      console.error("Error sending data:", error);
      alert("Failed to add session");
    }
  };

  return (
    <div className="min-h-screen w-full bg-gray-100 p-6">
      <div className=" mx-auto bg-white p-6 rounded-xl shadow-md">
        <h1 className="text-2xl font-bold text-center text-cyan-700 mb-6">Create a Study Session</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-medium mb-1">Session Title</label>
            <input type="text" name="title" className="input input-bordered w-full" required />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-medium mb-1">Tutor Name</label>
              <input type="text" name="tutorName" className="input input-bordered w-full" required />
            </div>
            <div>
              <label className="block font-medium mb-1">Average Rating</label>
              <input
                type="number"
                name="rating"
                className="input input-bordered w-full"
                placeholder="e.g., 4.5"
                step="0.1"
                min="0"
                max="5"
              />
            </div>
          </div>

          <div>
            <label className="block font-medium mb-1">Session Description</label>
            <textarea
              name="description"
              className="textarea textarea-bordered w-full h-28"
              required
            ></textarea>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-medium mb-1">Registration Start Date</label>
              <input type="date" name="regStart" className="input input-bordered w-full" required />
            </div>
            <div>
              <label className="block font-medium mb-1">Registration End Date</label>
              <input type="date" name="regEnd" className="input input-bordered w-full" required />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-medium mb-1">Class Start Date</label>
              <input type="date" name="classStart" className="input input-bordered w-full" required />
            </div>
            <div>
              <label className="block font-medium mb-1">Class End Date</label>
              <input type="date" name="classEnd" className="input input-bordered w-full" required />
            </div>
          </div>

          <div>
            <label className="block font-medium mb-1">Session Duration (in hours)</label>
            <input
              type="number"
              name="duration"
              className="input input-bordered w-full"
              placeholder="e.g., 2"
              min="0.5"
              step="0.5"
              required
            />
          </div>

          <div>
            <label className="block font-medium mb-1">Registration Fee</label>
            <input
              type="text"
              name="fee"
              defaultValue={0}
              className="input input-bordered w-full"
              placeholder="Default fee 0 after Admin make fee"
              readOnly // এটিই ব্যবহার করলে value দেখা যাবে কিন্তু edit করা যাবে না
            />
          </div>


          <div>
            <label className="block font-medium mb-1">Student Review Image (optional)</label>
            <input type="file" name="image" className="file-input file-input-bordered w-full" />
          </div>

          <div className="text-center">
            <button
              type="submit"
              className="btn bg-cyan-600 hover:bg-cyan-700 text-white px-8"
            >
              Create Session
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatSession;
