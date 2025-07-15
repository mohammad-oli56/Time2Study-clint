import axios from 'axios';
import React, { useRef, useState } from 'react';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';

const UserCard = ({ user, refetch }) => {
  const { name, role, email, status } = user;

  const [selectedRole, setSelectedRole] = useState(role);
  // const [showRequestModal, setShowRequestModal] = useState(false);

  const modalRef = useRef();
  const requestRef = useRef();

  const handleRoleChange = (e) => {
    const value = e.target.value;
    setSelectedRole(value);
  };

  const handleCheckRole = async () => {
    try {
      const res = await axios.patch(
        `${import.meta.env.VITE_SERVER_URL}/users/${user._id}`,
        { role: selectedRole }
      );

      if (res.data.modifiedCount > 0) {
        toast.success(`Role updated to ${selectedRole}`);
        modalRef.current.close();
        refetch();
      } else {
        toast.warning("No changes made.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to update role");
    }
  };

  const handleCancel = () => {
    setSelectedRole(role);
    modalRef.current.close();
  };

  return (
    <tr>
      <th>{name}</th>
      <td>{email}</td>
      <td>
        <span className={`badge ${status === 'verified' ? 'badge-success' : 'badge-warning'}`}>
          {status || 'Not verified'}
        </span>
      </td>
      <td>{role}</td>
      <td className="flex gap-2">
        <button className="btn btn-sm btn-outline" onClick={() => modalRef.current.showModal()}>
          Update Role
        </button>

        {status === 'requested' && (
          <button className="btn btn-sm btn-info text-white" onClick={() => requestRef.current.showModal()}>
            View Request
          </button>
        )}

        {/* Role Update Modal */}
        <dialog ref={modalRef} className="modal">
          <div className="modal-box">
            <form method="dialog">
              <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
            </form>
            <h3 className="font-bold text-lg mb-2">Select Role</h3>
            <select
              value={selectedRole}
              onChange={handleRoleChange}
              className="border w-full border-gray-300 rounded px-3 py-1 text-sm"
            >
              <option value="student">Student</option>
              <option value="tutor">Tutor</option>
              <option value="admin">Admin</option>
            </select>
            <div className="flex justify-between mt-4">
              <button className="btn btn-error" onClick={handleCheckRole}>Done</button>
              <button className="btn btn-success" onClick={handleCancel}>Cancel</button>
            </div>
          </div>
        </dialog>


        {/* Tutor Request Info Modal */}
        <dialog ref={requestRef} className="modal">
          <div className="modal-box">
            <form method="dialog">
              <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
            </form>
            <h3 className="font-bold text-xl mb-2">Tutor Request Info</h3>
            <div className="text-sm space-y-1">
              <p><strong>Age:</strong> {user.age || 'N/A'}</p>
              <p><strong>Subjects:</strong> {user.subjects || 'N/A'}</p>
              <p><strong>Experience:</strong> {user.hasExperience || 'N/A'}</p>
              {user.hasExperience === 'yes' && (
                <p><strong>Experience Details:</strong> {user.experienceDetails || 'N/A'}</p>
              )}
              <p><strong>Professional Note:</strong> {user.professionalNote || 'N/A'}</p>
            </div>

            <div className="mt-4 flex justify-between items-center">
              <button
                className="btn btn-sm btn-error"
                onClick={async () => {
                  // ✅ Close the modal first
                  requestRef.current.close();

                  // ✅ Wait a little for modal animation (optional, improves UX)
                  await new Promise(res => setTimeout(res, 200));

                  // ✅ Show input prompt AFTER closing modal
                  const { isConfirmed, value } = await Swal.fire({
                    title: 'Reject Request?',
                    input: 'text',
                    inputLabel: 'Optional message to user',
                    inputPlaceholder: 'Reason for rejection...',
                    showCancelButton: true,
                    confirmButtonText: 'Reject',
                    confirmButtonColor: '#d33',
                  });

                  if (isConfirmed) {
                    try {
                      const res = await axios.patch(
                        `${import.meta.env.VITE_SERVER_URL}/reject-request/${user._id}`,
                        { message: value }
                      );

                      if (res.data.modifiedCount > 0) {
                        toast.success('Request rejected.');
                        refetch(); // Refresh user list
                      } else {
                        toast.warning('No change made.');
                      }
                    } catch (err) {
                      console.error(err);
                      toast.error('Failed to reject request.');
                    }
                  }
                }}
              >
                Reject Request
              </button>


              <button
                className="btn btn-sm btn-neutral"
                onClick={() => requestRef.current.close()}
              >
                Close
              </button>
            </div>
          </div>
        </dialog>

      </td>
    </tr>
  );
};

export default UserCard;
