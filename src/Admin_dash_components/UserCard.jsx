import axios from 'axios';
import React, { useRef, useState } from 'react';
import { toast } from 'react-toastify';

const UserCard = ({ user,refetch }) => {
  const { name, role, email } = user;
console.log(user)
  // Store selected role
  const [selectedRole, setSelectedRole] = useState(role);

  // Access modal directly
  const modalRef = useRef();

  const handleRoleChange = (e) => {
    const value = e.target.value;
    setSelectedRole(value);
    console.log("Selected Role:", value);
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
      refetch(); // if you are using react-query to reload
    } else {
      toast.warning("No changes made.");
    }
  } catch (err) {
    console.error(err);
    toast.error("Failed to update role");
  }
};


  const handleCancel = () => {
    setSelectedRole(role); // Reset to original
    modalRef.current.close();
  };

  return (
    <tr>
      <th>{name}</th>
      <td>{email}</td>
      <td>{role}</td>
      <td>
        <button className="btn" onClick={() => modalRef.current.showModal()}>
          Update Role
        </button>

        <dialog ref={modalRef} id="my_modal_3" className="modal">
          <div className="modal-box">
            <form method="dialog">
              {/* Close (X) Button */}
              <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
                ✕
              </button>
            </form>
            <h3 className="font-bold text-lg mb-2">Select Role</h3>
            <div>
              <select
                value={selectedRole}
                onChange={handleRoleChange}
                className="border w-full border-gray-300 rounded px-3 py-1 text-sm"
              >
                <option value="student">Student</option>
                <option value="tutor">Tutor</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div className="flex justify-between mt-4">
              <button className="btn btn-error" onClick={handleCheckRole}>
                Done
              </button>
              <button className="btn btn-success" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          </div>
        </dialog>
      </td>
    </tr>
  );
};

export default UserCard;
