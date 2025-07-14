import React from 'react';
import { Link } from 'react-router';

const CardsComponents = ({dat}) => {
    
    const {title,_id,image}=dat
    // console.log(_id)
    return (
        <div>
            <div className="card bg-gray-50  shadow-sm">
                <figure className="px-5 pt-5">
                    <img
                        src={image}
                        alt="Shoes"
                        className="rounded-xl" />
                </figure>
                <div className="card-body items-center text-center">
                    <h2 className="card-title">{title}</h2>
                    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
                    <div className="card-actions">
                          <Link to={`/details/${_id}`}>
                        <button className="btn btn-primary">button</button>
                        </Link>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default CardsComponents;