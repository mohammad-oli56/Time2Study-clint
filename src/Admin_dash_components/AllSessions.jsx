import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { useLoaderData } from 'react-router';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';

const AllSessions = () => {
    const sessions = useLoaderData();
    const [approvedSessions, setApprovedSessions] = useState([]);
    const [editSession, setEditSession] = useState(null); // store selected session

    useEffect(() => {
        const filtered = sessions.filter((session) => session.status === 'approved');
        setApprovedSessions(filtered);
    }, [sessions]);

    const handelDelete = (id) => {
        Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, delete it!',
        }).then((result) => {
            if (result.isConfirmed) {
                axios
                    .delete(`${import.meta.env.VITE_SERVER_URL}/adminsession/${id}`)
                    .then((res) => {
                        if (res.data.deletedCount > 0) {
                            setApprovedSessions((prev) => prev.filter((session) => session._id !== id));
                            toast.success('Session deleted successfully!');
                        } else {
                            toast.error('Session not found or could not be deleted.');
                        }
                    })
                    .catch((err) => {
                        console.error(err);
                        toast.error('Something went wrong while deleting.');
                    });
            }
        });
    };

    const handelUpdate = (e) => {
        e.preventDefault();

        const form = e.target;

        const updatedSession = {
            title: form.title.value,
            tutorName: editSession.tutorName, // not editable
            description: form.description.value,
            duration: form.duration.value,
            fee: parseFloat(form.fee.value),
            regStart: form.regStart.value,
            regEnd: form.regEnd.value,
            classStart: form.classStart.value,
            classEnd: form.classEnd.value,
            email: editSession.email, // not editable
        };

        axios.patch(`${import.meta.env.VITE_SERVER_URL}/adminsession/${editSession._id}`, updatedSession)
            .then((res) => {
                if (res.data.modifiedCount > 0) {
                    toast.success('Session updated successfully!');
                    // Update state locally
                    setApprovedSessions(prev =>
                        prev.map(s =>
                            s._id === editSession._id ? { ...s, ...updatedSession } : s
                        )
                    );
                    document.getElementById('edit_modal').close();
                } else {
                    toast.warn('No changes were made.');
                }
            })
            .catch((err) => {
                console.error(err);
                toast.error('Something went wrong while updating.');
            });
    };



    return (
        <div className="p-4 max-full mx-auto">
            <h1 className="text-2xl font-bold mb-4 text-center">Approved Sessions</h1>

            {approvedSessions.length === 0 ? (
                <p className="text-center">No approved sessions found.</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                    {approvedSessions.map((session) => (
                        <div
                            key={session._id}
                            className="border rounded-lg p-4 shadow-md bg-white flex flex-col justify-between"
                        >
                            <div>
                                <img
                                    src={session.image}
                                    alt={session.title}
                                    className="w-full h-48 object-cover rounded mb-3"
                                />
                                <h2 className="text-xl font-semibold">{session.title}</h2>
                                <p><strong>Tutor:</strong> {session.tutorName}</p>
                                <p><strong>Description:</strong> {session.description}</p>
                                <p><strong>Duration:</strong> {session.duration} hours</p>
                                <p><strong>Fee:</strong> {session.fee === 0 ? 'Free' : `৳${session.fee}`}</p>
                                <p><strong>Reg. Start:</strong> {session.regStart}</p>
                                <p><strong>Reg. End:</strong> {session.regEnd}</p>
                                <p><strong>Class Start:</strong> {session.classStart}</p>
                                <p><strong>Class End:</strong> {session.classEnd}</p>
                                <p><strong>Email:</strong> {session.email}</p>
                            </div>

                            <div className="flex justify-between mt-4">
                                <button
                                    className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
                                    onClick={() => {
                                        setEditSession(session);
                                        document.getElementById('edit_modal').showModal();
                                    }}
                                >
                                    Update
                                </button>
                                <button
                                    onClick={() => handelDelete(session._id)}
                                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Modal with editable form */}
            <dialog id="edit_modal" className="modal">
                <div className="modal-box max-w-2xl">
                    <form method="dialog">
                        <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
                    </form>
                    {editSession && (
                        <form onSubmit={handelUpdate} className="space-y-4">
                            <div>
                                <label className="label font-semibold">Title</label>
                                <input name="title" defaultValue={editSession.title} className="input input-bordered w-full" />
                            </div>


                            <div>
                                <label className="label font-semibold">Duration (hours)</label>
                                <input name="duration" defaultValue={editSession.duration} className="input input-bordered w-full" />
                            </div>

                            <div>
                                <label className="label font-semibold">Fee (৳)</label>
                                <input name="fee" type="number" defaultValue={editSession.fee} className="input input-bordered w-full" />
                            </div>

                            <div>
                                <label className="label font-semibold">Registration Start</label>
                                <input name="regStart" type="date" defaultValue={editSession.regStart} className="input input-bordered w-full" />
                            </div>

                            <div>
                                <label className="label font-semibold">Registration End</label>
                                <input name="regEnd" type="date" defaultValue={editSession.regEnd} className="input input-bordered w-full" />
                            </div>

                            <div>
                                <label className="label font-semibold">Class Start</label>
                                <input name="classStart" type="date" defaultValue={editSession.classStart} className="input input-bordered w-full" />
                            </div>

                            <div>
                                <label className="label font-semibold">Class End</label>
                                <input name="classEnd" type="date" defaultValue={editSession.classEnd} className="input input-bordered w-full" />
                            </div>

                            <div>
                                <label className="label font-semibold">Description</label>
                                <textarea name="description" defaultValue={editSession.description} className="textarea textarea-bordered w-full" />
                            </div>



                            <button type="submit" className="btn bg-blue-600 text-white w-full">Update</button>
                        </form>
                    )}
                </div>
            </dialog>
        </div>
    );
};

export default AllSessions;
