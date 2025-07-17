import axios from 'axios';
import React, { useEffect, useState } from 'react';
import CardsComponents from '../Pages/CardsComponents';

const Reject = () => {
    const [allSessions, setAllSessions] = useState([]);
          const [loading, setLoading] = useState(true);
        
          useEffect(() => {
            const fetchSessions = async () => {
              try {
                const res = await axios.get(`${import.meta.env.VITE_SERVER_URL}/sessions-allget`);
                setAllSessions(res.data);
                setLoading(false);
              } catch (err) {
                console.error('Failed to fetch sessions', err);
                setLoading(false);
              }
            };
        
            fetchSessions();
          }, []);
        
          const data = allSessions.filter(item => item.status === 'rejected');
        
          if (loading) return <p className="text-center mt-10">Loading...</p>;
    return (
        <div>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 min-h-[calc(100vh-116px)] max-w-screen-2xl  mx-auto px-8 md:px-12 lg:px-16">
                {
                    data.slice(0, 6).map(dat => <CardsComponents dat={dat}></CardsComponents>)
                }
                
            </div>
        </div>
    );
};

export default Reject;