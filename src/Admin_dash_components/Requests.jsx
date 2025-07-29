import React, { useContext, useRef, useState } from 'react';
import { AuthContext } from '../contex/AuthContex';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';
import Loading from '../Components/Loding';

const Requests = () => {
  const { userprofile } = useContext(AuthContext);
  const [selectedUser, setSelectedUser] = useState(null);
  const modalRef = useRef();

  const { data: users = [], isLoading, refetch } = useQuery({
    queryKey: ['all-users', userprofile?.email],
    enabled: !!userprofile?.email,
    queryFn: async () => {
      const res = await axios.get(
        `${import.meta.env.VITE_SERVER_URL}/all-users?adminEmail=${userprofile.email}`
      );
      return res.data;
    },
  });

  if (isLoading) return <Loading />;

  const requestedUsers = users.filter(user => user.status === 'requested');

  const handleReject = async () => {
    modalRef.current.close();
    await new Promise(r => setTimeout(r, 200));

    const { isConfirmed, value } = await Swal.fire({
      title: 'Reject Request?',
      input: 'text',
      inputLabel: 'Optional message to user',
      inputPlaceholder: 'Reason for rejection...',
      showCancelButton: true,
      confirmButtonText: 'Reject',
      confirmButtonColor: '#d33',
    });

    if (isConfirmed && selectedUser) {
      try {
        const res = await axios.patch(
          `${import.meta.env.VITE_SERVER_URL}/reject-request/${selectedUser._id}`,
          { message: value }
        );
        if (res.data.modifiedCount > 0) {
          toast.success('Request rejected.');
          refetch();
        } else {
          toast.warning('No change made.');
        }
      } catch (err) {
        toast.error('Failed to reject request.');
        console.error(err);
      }
    }
  };

  const handleApproved = async (_id) => {
    try {
      const res = await axios.patch(
        `${import.meta.env.VITE_SERVER_URL}/users-aproved/${_id}`,
        { role: 'tutor', status: 'verified' }
      );

      if (res.data.modifiedCount > 0) {
        toast.success('Tutor approved.');
        modalRef.current.close();
        refetch();
      } else {
        toast.warning('No changes made.');
      }
    } catch (err) {
      toast.error('Failed to approve tutor.');
      console.error(err);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4 text-center">
        Tutor Requests ({requestedUsers.length})
      </h1>

      {requestedUsers.length === 0 ? (
        <p className="text-center text-gray-500">No tutor requests at the moment.</p>
      ) : (
        <div className="grid gap-4">
          {requestedUsers.map(user => (
            <div key={user._id} className="bg-white shadow p-4 rounded-md">
              <h2 className="text-lg font-semibold">{user.name}</h2>
              <p>Email: {user.email}</p>
              <p>Age: {user.age}</p>
              <p>Subjects: {user.subjects}</p>
              <p>Experience: {user.hasExperience}</p>
              {user.hasExperience === 'yes' && <p>Details: {user.experienceDetails}</p>}
              <p>Note: {user.professionalNote}</p>

              <div className="mt-4 flex gap-3">
                <button onClick={() => handleApproved(user._id)} className="btn btn-success btn-sm">
                  Approve
                </button>
                <button
                  className="btn btn-warning btn-sm"
                  onClick={() => {
                    setSelectedUser(user);
                    modalRef.current.showModal();
                  }}
                >
                  View Request
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal for selected user */}
      <dialog ref={modalRef} className="modal">
        <div className="modal-box">
          <form method="dialog">
            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
          </form>
          <h3 className="font-bold text-xl mb-2">Tutor Request Info</h3>
          <div className="text-sm space-y-1">
            <p><strong>Age:</strong> {selectedUser?.age || 'N/A'}</p>
            <p><strong>Subjects:</strong> {selectedUser?.subjects || 'N/A'}</p>
            <p><strong>Experience:</strong> {selectedUser?.hasExperience || 'N/A'}</p>
            {selectedUser?.hasExperience === 'yes' && (
              <p><strong>Experience Details:</strong> {selectedUser?.experienceDetails || 'N/A'}</p>
            )}
            <p><strong>Professional Note:</strong> {selectedUser?.professionalNote || 'N/A'}</p>
          </div>

          <div className="mt-4 flex justify-between">
            <button className="btn btn-error btn-sm" onClick={handleReject}>
              Reject Request
            </button>
            <button
              className="btn btn-neutral btn-sm"
              onClick={() => modalRef.current.close()}
            >
              Close
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default Requests;
