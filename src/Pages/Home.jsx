import React, { useEffect, useState } from 'react';
import Banner from '../Components/Banner';
import Text from '../Components/Text';
import CardsComponents from './CardsComponents';
// import { useLoaderData } from 'react-router';
import Manage from '../Components/Manage';
import Faquestion from '../Components/Faquestion';
import axios from 'axios';

const Home = () => {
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
    
      const data = allSessions.filter(item => item.status === 'approved');
    
      if (loading) return <p className="text-center mt-10">Loading...</p>;
    return (
        <div>
            <div data-aos="fade-down">
                <Banner></Banner>
            </div>
            <Text></Text>
                <h1 className='text-center  mt-16 mb-5 underline font-bold text-2xl'>Sessions</h1>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 min-h-[calc(100vh-116px)] max-w-screen-2xl  mx-auto px-8 md:px-12 lg:px-16">
                {
                    data.slice(0, 6).map(dat => <CardsComponents dat={dat}></CardsComponents>)
                }
                
            </div>
            <div className=" min-h-[calc(100vh-116px)] max-w-screen-2xl  mx-auto px-8 md:px-12 lg:px-16">

                <Manage></Manage>
                
            </div>
            <Faquestion></Faquestion>
        </div>
        
    );
};

export default Home;