import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../contex/AuthContex';
import { FaEdit } from 'react-icons/fa';
import useRole from '../hook/useRole';
import Loading from '../Components/Loding';
import axios from 'axios';

const First = () => {
  const { userprofile } = useContext(AuthContext);
  const [role, isloading] = useRole();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(userprofile?.displayName || '');
  const [userr, setUserr] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_SERVER_URL}/all-userss`)
      .then(res => {
        if (Array.isArray(res.data)) {
          setUserr(res.data);
        } else {
          setUserr([]);
          console.warn('Expected array from API but got:', res.data);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  // safe find:
  const owner = Array.isArray(userr)
    ? userr.find(user => userprofile?.email === user.email)
    : null;

  const handleNameUpdate = () => {
    // Update logic here
    setEditing(false);
  };

  if (isloading || loading) return <Loading />;

  return (
    <div className="w-full flex justify-center my-16 px-4">
      <div className="w-full max-w-2xl bg-gray-100 shadow-2xl rounded-xl p-8">
        <div className="flex flex-col items-center">
          <img
            src={owner?.image || userprofile?.photoURL || 'https://via.placeholder.com/150'}
            alt="User"
            className="w-32 h-32 rounded-full object-cover mb-4 border-4 border-blue-500"
          />

          {/* Editable Name Section */}
          <div className="flex items-center gap-2 mb-2">
            {editing ? (
              <input
                value={name}
                onChange={e => setName(e.target.value)}
                className="text-xl border rounded px-2 py-1"
              />
            ) : (
              <h2 className="text-2xl font-bold text-gray-800">{name}</h2>
            )}

            <button
              onClick={() => {
                if (editing) handleNameUpdate();
                else setEditing(true);
              }}
              className="text-blue-500 hover:text-blue-700"
              title={editing ? 'Save' : 'Edit'}
            >
              <FaEdit />
            </button>
          </div>

          <p className="text-gray-600 mb-1">{userprofile?.email}</p>
          <span className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-medium mt-1">
            Role: {role}
          </span>
        </div>
      </div>
    </div>
  );
};

export default First;
