import React from 'react';

const RequestCard = ({ dat }) => {
  
 const pendingRequests = Array.isArray(dat)
    ? dat.filter(item => item.status === 'not-approved')
    : [];

  return (
    <div className="p-4">
      <h2 className="text-lg font-bold mb-4">Pending Approval Requests</h2>

      {pendingRequests.length === 0 ? (
        <p className="text-gray-500">No pending requests found.</p>
      ) : (
        pendingRequests.map((item, index) => (
          <div key={item._id || index} className="border p-3 rounded mb-3 shadow-sm">
            <h3 className="text-xl font-semibold">{item.title}</h3>
            <p className="text-gray-600">{item.description || 'No description'}</p>
            <p className="text-sm text-gray-400 mt-1">Status: {item.status}</p>
            {/* Optional: Approve Button */}
            <button className="btn btn-sm btn-success mt-2">Approve</button>
          </div>
        ))
      )}
    </div>
  );
};

export default RequestCard;
