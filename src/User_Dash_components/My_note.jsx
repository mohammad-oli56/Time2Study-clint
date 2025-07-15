import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react';
import { FaTrashAlt, FaEdit } from 'react-icons/fa';
import { AuthContext } from '../contex/AuthContex';
import Swal from 'sweetalert2';

const My_note = () => {
  const { userprofile } = useContext(AuthContext);
  const [notes, setNotes] = useState([]);

  // For edit modal
  const [editNote, setEditNote] = useState(null);
  const [newTitle, setNewTitle] = useState('');
  const [newNote, setNewNote] = useState('');

  // Fetch notes on mount
  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_SERVER_URL}/get-notes?email=${userprofile.email}`
        );
        setNotes(data);
      } catch (error) {
        console.error('Error fetching notes:', error);
      }
    };

    if (userprofile?.email) fetchNotes();
  }, [userprofile]);

  // DELETE Note
  const handleDelete = async (_id) => {
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!',
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const res = await axios.delete(
            `${import.meta.env.VITE_SERVER_URL}/materials-delete/${_id}`
          );
          if (res.data.deletedCount > 0) {
            setNotes((prev) => prev.filter((note) => note._id !== _id));
            Swal.fire('Deleted!', 'Your note has been deleted.', 'success');
          } else {
            Swal.fire('Oops!', 'Failed to delete the note.', 'error');
          }
        } catch (error) {
          console.error('Delete Error:', error);
          Swal.fire('Error', 'Something went wrong.', 'error');
        }
      }
    });
  };

  // Edit note
  const handleEdit = (note) => {
    setEditNote(note);
    setNewTitle(note.title);
    setNewNote(note.note);
  };

  // Update note
  const handleUpdate = async () => {
    try {
      const res = await axios.put(
        `${import.meta.env.VITE_SERVER_URL}/update-note/${editNote._id}`,
        {
          title: newTitle,
          note: newNote,
        }
      );

      if (res.data.modifiedCount > 0) {
        Swal.fire('Updated!', 'Your note has been updated.', 'success');
        setNotes((prev) =>
          prev.map((n) =>
            n._id === editNote._id ? { ...n, title: newTitle, note: newNote } : n
          )
        );
        setEditNote(null);
      } else {
        Swal.fire('No change!', 'Note was not modified.', 'info');
      }
    } catch (error) {
      console.error('Update error:', error);
      Swal.fire('Error', 'Failed to update note.', 'error');
    }
  };

  return (
    <div className="min-h-screen w-full bg-gray-100 p-6">
      <div className="mx-auto">
        <h1 className="text-2xl font-semibold mb-6 text-center text-gray-700">My Notes</h1>

        {notes.length === 0 ? (
          <p className="text-center text-gray-500">You haven't created any notes yet.</p>
        ) : (
          <div className="grid gap-4">
            {notes.map((note) => (
              <div
                key={note._id}
                className="bg-white p-5 rounded-xl shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-xl font-semibold text-cyan-700 mb-1">{note.title}</h2>
                    <p className="text-gray-700 mb-2">{note.note}</p>
                    <p className="text-sm text-gray-400">Created on: {note.date}</p>
                  </div>
                  <div className="flex gap-3 text-gray-500 text-lg">
                    <button
                      className="hover:text-blue-600"
                      title="Edit"
                      onClick={() => handleEdit(note)}
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => handleDelete(note._id)}
                      className="hover:text-red-600"
                      title="Delete"
                    >
                      <FaTrashAlt />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {editNote && (
        <div className="fixed inset-0 z-50 bg-gray-100 bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <h2 className="text-lg font-semibold mb-4 text-center">Edit Note</h2>
            <input
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Title"
              className="w-full p-2 border rounded mb-3"
            />
            <textarea
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              placeholder="Note"
              className="w-full p-2 border rounded mb-3"
            ></textarea>
            <div className="flex justify-between">
              <button onClick={handleUpdate} className="btn btn-success">
                Update
              </button>
              <button onClick={() => setEditNote(null)} className="btn btn-error">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default My_note;
