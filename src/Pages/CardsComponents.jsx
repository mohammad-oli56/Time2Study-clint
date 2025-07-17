import React from 'react';
import { Link } from 'react-router'; // ঠিক করা

const CardsComponents = ({ dat }) => {
    const { title, _id, image, regEnd, description } = dat;

    const todayDate = new Date();
    const regEndDate = new Date(regEnd);
    const remainingTime = regEndDate - todayDate;

    const isOver = remainingTime <= 0;
    const daysLeft = Math.ceil(remainingTime / (1000 * 60 * 60 * 24));

    return (

        <div className="card bg-base-100  shadow-sm">
            <figure>
                <img
                    src={image}
                    alt="Session"
                    className="w-full h-60 object-cover rounded-md" // 50px = 12 (3rem) Tailwind
                />
                {!isOver ? (
                    <div className="absolute top-5 left-2 bg-green-600 text-white px-5 py-2 rounded text-xs font-semibold shadow-lg">
                        {daysLeft} Day left
                    </div>
                ) : (
                    <p className="absolute top-5 left-2 bg-red-600 text-white px-5 py-2 rounded text-xs font-semibold shadow-lg">
                        Date Over
                    </p>
                )}
            </figure>




            <div className="card-body">
                <div className=" text-left">
                    <h3 className="text-xl font-bold mb-1">Title: {title}</h3>
                  

                    <h3 className="text-lg font-semibold mb-1">Description: {description || 'No description available'}</h3>
               
                </div>


                {/* button */}
                <div className="card-actions justify-start">

                    <div className="">
                        {isOver ? (
                            <button
                                className="btn bg-gray-300 text-red-600 cursor-not-allowed"
                                disabled
                            >
                                Date Over
                            </button>
                        ) : (
                            <Link to={`/details/${_id}`}>
                                <button className="btn btn-primary">View Details</button>
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </div>

    );
};

export default CardsComponents;
