import React, { useEffect, useState } from 'react';
import CardsComponents from '../Pages/CardsComponents';
import axios from 'axios';
import Loading from './Loding';

const All_session = () => {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [count, setCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 8;

  // Total number of pages
  const totalPages = Math.ceil(count / itemsPerPage);
  const pages = [...Array(totalPages).keys()].map(n => n + 1);

  // Fetch session count
  useEffect(() => {
    const fetchCount = async () => {
      const { data } = await axios.get(`${import.meta.env.VITE_SERVER_URL}/approvedsessioncount`);
      setCount(data.count); // ✅ Must be { count: number }
    };

    fetchCount();
  }, []);

  // Fetch paginated sessions
  useEffect(() => {
    const fetchSessions = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`${import.meta.env.VITE_SERVER_URL}/sessions-approved?page=${currentPage}&limit=${itemsPerPage}`);
        setSessions(res.data);
      } catch (err) {
        console.error('Failed to fetch sessions', err);
      } finally {
        setLoading(false);
      }
    };

    fetchSessions();
  }, [currentPage]);

  if (loading) return <Loading></Loading>

  return (
    <div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-4 py-5 min-h-[calc(100vh-116px)] max-w-screen-2xl mx-auto px-8 md:px-12 lg:px-16">
        {sessions.length === 0 ? (
          <p className="col-span-full text-center text-gray-500">No approved sessions found.</p>
        ) : (
          sessions.map(session => <CardsComponents key={session._id} dat={session} />)
        )}
      </div>

      {/* Pagination Buttons */}
      <div className='flex justify-center gap-2 mb-10'>
        {pages.map(page => (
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
