import React from 'react';
import Banner from '../Components/Banner';
import Text from '../Components/Text';
import CardsComponents from './CardsComponents';
import { useLoaderData } from 'react-router';
import Manage from '../Components/Manage';
import Faquestion from '../Components/Faquestion';

const Home = () => {
    const data = useLoaderData()
    console.log(data)
    return (
        <div>
            <div data-aos="fade-down">
                <Banner></Banner>
            </div>
            <Text></Text>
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