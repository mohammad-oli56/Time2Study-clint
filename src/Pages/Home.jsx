import React, { useEffect, useState } from 'react';
import Banner from '../Components/Banner';
import Text from '../Components/Text';
import CardsComponents from './CardsComponents';
import Manage from '../Components/Manage';
import Faquestion from '../Components/Faquestion';
import axios from 'axios';
import Loading from '../Components/Loding';
import SalesPromotion from '../Components/SalesPromotion';
import Reviews from '../Components/Reviews';
import NewsletterSignup from '../Components/NewsletterSignup';
import HowItWorks from '../Components/HowItWorks';
import PricingPlans from '../Components/PricingPlans';

const Home = () => {
  const [allSessions, setAllSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  console.log(allSessions)
  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_SERVER_URL}/sessions-allget`);

        // ✅ Check if data is array
        if (Array.isArray(res.data)) {
          setAllSessions(res.data);
        } else {
          console.warn("Expected array but got:", res.data);
          setAllSessions([]);
        }

        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch sessions', err);
        setLoading(false);
      }
    };

    fetchSessions();
  }, []);

  // ✅ Defensive filter
  const data = Array.isArray(allSessions)
    ? allSessions.filter(item => item.status === 'approved')
    : [];

  if (loading) return <Loading />;

  return (
    <div>
      <div data-aos="fade-down">
        <Banner />
      </div>


      <Text />


      <h1 className="text-center mt-16 mb-5 underline font-bold text-2xl">Sessions</h1>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 min-h-[calc(100vh-116px)] max-w-screen-2xl mx-auto px-8 md:px-12 lg:px-16">
        {data.slice(0, 6).map(dat => (
          <CardsComponents key={dat._id} dat={dat} />
        ))}
      </div>



      <div className="min-h-[calc(100vh-116px)] mt-20 max-w-screen-2xl mx-auto px-8 md:px-12 lg:px-16">
        <Manage />
      </div>

        <HowItWorks></HowItWorks>
        <PricingPlans></PricingPlans>
        <NewsletterSignup></NewsletterSignup>
        <Reviews></Reviews>
        <SalesPromotion></SalesPromotion>

      <Faquestion />
    </div>
  );
};

export default Home;
