import axios from 'axios';
import React, { useState } from 'react';
import { useLoaderData } from 'react-router';
import { imageUpload } from '../api/utils';

const Upload = () => {
  const data = useLoaderData();
  const { _id, title, tutorName } = data || {};
  const [message, setMessage] = useState('');

  const handleUpload = async (e) => {
    e.preventDefault();
    const form = e.target;
    const url = form.url.value;
    const text = form.text.value;
    const reviewImage = form?.image?.files[0];

    const imageurl = await imageUpload(reviewImage);
    if (!imageurl) {
      alert("Image upload failed!");
      return;
    }

    try {
      const response = await axios.put(
        `${import.meta.env.VITE_SERVER_URL}/upload/${_id}`,
        {
          material: url,
          message: text,
          images: imageurl  // <-- Use image URL from hosting
        }
      );

      console.log('Upload success:', response.data);
      setMessage('✅ Material uploaded successfully!');
      form.reset(); // Optional: clear the form
    } catch (error) {
      console.error('Upload failed:', error);
      setMessage('❌ Failed to upload material.');
    }
  };

  return (
    <div className="w-full mx-auto bg-white p-9 rounded ">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">
        Upload Materials for: {title || 'Untitled'}
      </h2>
      <p className="mb-4 text-sm text-gray-600">Tutor: {tutorName || 'Unknown'}</p>

      <form onSubmit={handleUpload} className="space-y-4">
        <div>
          <label className="block mb-1 text-gray-700 font-medium">
            Material Link (Google Doc, PDF, etc.)
          </label>
          <input
            type="url"
            name="url"
            required
            placeholder="https://docs.google.com/..."
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block mb-1 text-gray-700 font-medium">
            Note
          </label>
          <textarea
            name="text"
            required
            placeholder="Write any note or description..."
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
        </div>

        <div>
          <label className="block font-medium mb-1">Student Review Image (optional)</label>
          <input type="file" name="image" className="file-input file-input-bordered w-full" />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Upload Material
        </button>
      </form>

      {message && (
        <p className="mt-4 text-center font-medium text-green-600">{message}</p>
      )}
    </div>
  );
};

export default Upload;
