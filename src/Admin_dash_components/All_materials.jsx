import React from 'react';
import { useLoaderData } from 'react-router';

const All_materials = () => {
    const data = useLoaderData()
    console.log(data)
    return (
        <div>
            <h1>all materials</h1>
        </div>
    );
};

export default All_materials;