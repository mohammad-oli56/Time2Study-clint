import React from 'react';
import { useLoaderData } from 'react-router';
import CardsComponents from '../Pages/CardsComponents';

const All_session = () => {
    const data = useLoaderData()
    return (
        <div>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-4 py-5 min-h-[calc(100vh-116px)] max-w-screen-2xl  mx-auto px-8 md:px-12 lg:px-16">
                {
                    data.map(dat => <CardsComponents dat={dat}></CardsComponents>)
                }

            </div>
        </div>
    );
};

export default All_session;