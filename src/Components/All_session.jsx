// src/Components/All_session.jsx
import React, { useEffect, useState } from 'react';
import CardsComponents from '../Pages/CardsComponents';
import axios from 'axios';
import Loading from './Loding';

const All_session = () => {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const [search, setSearch] = useState('');
  const [sortOrder, setSortOrder] = useState(''); // 'asc' or 'desc'

  const itemsPerPage = 8;

  // Fetch all sessions once
  useEffect(() => {
    const fetchSessions = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`${import.meta.env.VITE_SERVER_URL}/sessions-approved`);
        setSessions(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error('Failed to fetch sessions', err);
        setSessions([]);
      } finally {
        setLoading(false);
      }
    };

    fetchSessions();
  }, []);

  if (loading) return <Loading />;

  // Filter sessions by search term
  const filteredSessions = sessions.filter((s) =>
    s.title.toLowerCase().includes(search.toLowerCase())
  );

  // Sort sessions by fee
  const sortedSessions = [...filteredSessions].sort((a, b) => {
    const feeA = Number(a.fee) || 0;
    const feeB = Number(b.fee) || 0;

    if (sortOrder === 'asc') return feeA - feeB;
    if (sortOrder === 'desc') return feeB - feeA;
    return 0;
  });

  // Pagination
  const totalPages = Math.max(1, Math.ceil(sortedSessions.length / itemsPerPage));
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  const paginatedSessions = sortedSessions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="max-w-screen-2xl mx-auto px-8 md:px-12 lg:px-16 py-5">
      
      {/* Search & Sorting */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
        <input
          type="text"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1); // reset page on search
          }}
          placeholder="Search sessions..."
          className="input input-bordered w-full md:w-64"
        />
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="select select-bordered w-full md:w-48"
        >
          <option value="">Sort by Fee</option>
          <option value="asc">Fee: Low to High</option>
          <option value="desc">Fee: High to Low</option>
        </select>
      </div>

      {/* Sessions Grid */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
        {paginatedSessions.length === 0 ? (
          <p className="col-span-full text-center text-gray-500">No sessions found.</p>
        ) : (
          paginatedSessions.map((session) => (
            <CardsComponents key={session._id} dat={session} />
          ))
        )}
      </div>

      {/* Pagination */}
      <div className="flex justify-center gap-2 my-10">
        {pages.map((page) => (
          <button
            key={page}
            className={`btn ${currentPage === page ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
            onClick={() => setCurrentPage(page)}
          >
            {page}
          </button>
        ))}
      </div>
    </div>
  );
};

export default All_session;
