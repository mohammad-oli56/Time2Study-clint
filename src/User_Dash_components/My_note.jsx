import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react';
import { FaTrashAlt, FaEdit } from 'react-icons/fa';
import { AuthContext } from '../contex/AuthContex';

const My_note = () => {
    const {userprofile}=useContext(AuthContext)
    // Dummy notes data (replace with server data later)
    // const notes = [
    //     {
    //         id: 1,
    //         title: "React Basics",
    //         content: "Learned about components, props, and hooks in React.",
    //         createdAt: "2025-07-01",
    //     },
    //     {
    //         id: 2,
    //         title: "Assignment Reminder",
    //         content: "Submit the final project before Friday night.",
    //         createdAt: "2025-07-05",
    //     },
    // ];

    const [notes, setNotes] = useState([]);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const { data } = await axios.get(`${import.meta.env.VITE_SERVER_URL}/get-notes?email=${userprofile.email}`);
        setNotes(data);
        console.log("Fetched notes:", data);
      } catch (error) {
        console.error("Error fetching notes:", error);
      }
    };

    fetchNotes();
  }, [userprofile]);
  console.log(notes)

    return (
        <div className="min-h-screen w-full bg-gray-100 p-6">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-2xl font-semibold mb-6 text-center text-gray-700">My Notes</h1>

                {notes.length === 0 ? (
                    <p className="text-center text-gray-500">You haven't created any notes yet.</p>
                ) : (
                    <div className="grid gap-4">
                        {notes.map((note) => (
                            <div key={note.id} className="bg-white p-5 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h2 className="text-xl font-semibold text-cyan-700 mb-1">{note.title}</h2>
                                        <p className="text-gray-700 mb-2">{note.note}</p>
                                        <p className="text-sm text-gray-400">Created on: {note.date}</p>
                                    </div>
                                    <div className="flex gap-3 text-gray-500 text-lg">
                                        <button className="hover:text-blue-600" title="Edit">
                                            <FaEdit />
                                        </button>
                                        <button className="hover:text-red-600" title="Delete">
                                            <FaTrashAlt />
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

export default My_note;
