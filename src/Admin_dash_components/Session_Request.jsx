import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import Loading from '../Components/Loding';

const Session_Request = () => {
  const [allSessions, setAllSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  const [sessionType, setSessionType] = useState('free');
  const [fee, setFee] = useState(0);
  const [selectedSessionId, setSelectedSessionId] = useState(null);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_SERVER_URL}/sessions-allget`)
      .then((res) => {
        setAllSessions(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching sessions:', err);
        setLoading(false);
      });
  }, []);

  const handleStatusChange = async (id, newStatus, amount = 0) => {
    try {
      const res = await axios.patch(`${import.meta.env.VITE_SERVER_URL}/sessions-status/${id}`, {
        status: newStatus,
        fee: amount,
      });

      if (res.data.modifiedCount > 0) {
        setAllSessions((prev) =>
          prev.map((session) =>
            session._id === id ? { ...session, status: newStatus, fee: amount } : session
          )
        );
        toast.success(`Session ${newStatus === 'approved' ? 'approved' : 'rejected'} successfully!`);
        document.getElementById('approval_modal')?.close();
      }
    } catch (err) {
      console.error('Status update failed', err);
      toast.error('Something went wrong!');
    }
  };

  const openModal = (sessionId) => {
    setSelectedSessionId(sessionId);
    setSessionType('free');
    setFee(0);
    document.getElementById('approval_modal')?.showModal();
  };

  const pendingSessions = allSessions.filter(
    (item) => item.status === 'not-approved' || item.status === 'pending'
  );

  if (loading) return <Loading></Loading>

  return (
    <div className="max-w-7xl mx-auto px-4 mt-10">
      <h2 className="text-2xl font-bold mb-6 text-center">Pending Tutor Session Requests</h2>

      {pendingSessions.length === 0 ? (
        <p className="text-center text-gray-500">No pending sessions available.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {pendingSessions.map((session) => (
            <div
              key={session._id}
              className="border rounded-lg shadow-lg p-4 bg-white flex flex-col justify-between"
            >
              <div>
                <img
                  src={session.image}
                  alt={session.title}
                  className="w-full h-40 object-cover rounded mb-3"
                />
                <h3 className="text-xl font-semibold mb-2">{session.title}</h3>
                <p>
                  <span className="font-semibold">Tutor:</span> {session.tutorName}
                </p>
                <p>
                  <span className="font-semibold">Description:</span> {session.description}
                </p>
                <p>
                  <span className="font-semibold">Fee:</span> {session.fee}৳
                </p>
                <p>
                  <span className="font-semibold">Reg End:</span> {session.regEnd}
                </p>
                <p className="text-red-500 font-semibold">Status: {session.status}</p>
              </div>

              <div className="flex justify-between mt-4">
                <button
                  className="btn btn-outline btn-success"
                  onClick={() => openModal(session._id)}
                >
                  Approve
                </button>

                <button
                  onClick={() => handleStatusChange(session._id, 'rejected')}
                  className="bg-red-600 text-white px-3 py-1.5 rounded hover:bg-red-700"
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal: use only one outside the map */}
      <dialog id="approval_modal" className="modal">
        <div className="modal-box">
          <form method="dialog">
            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
          </form>

          <h3 className="font-bold text-lg mb-4">Is the session Free or Paid?</h3>

          <div className="flex gap-4 mb-4">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="sessionType"
                value="free"
                checked={sessionType === 'free'}
                onChange={() => {
                  setSessionType('free');
                  setFee(0);
                }}
              />
              Free
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="sessionType"
                value="paid"
                checked={sessionType === 'paid'}
                onChange={() => setSessionType('paid')}
              />
              Paid
            </label>
          </div>

          {sessionType === 'paid' && (
            <div className="mb-4">
              <label className="block font-medium mb-1">Enter Fee Amount</label>
              <input
                type="number"
                value={fee}
                onChange={(e) => setFee(Number(e.target.value))}
                className="input input-bordered w-full"
                placeholder="Enter fee amount"
                required
              />
            </div>
          )}

          <button
            onClick={() => handleStatusChange(selectedSessionId, 'approved', fee)}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Approve Session
          </button>
        </div>
      </dialog>
    </div>
  );
};

export default Session_Request;
