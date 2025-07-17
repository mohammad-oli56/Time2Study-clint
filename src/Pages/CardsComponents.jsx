import React from 'react';
import { Link } from 'react-router'; // ✅ Corrected import

const CardsComponents = ({ dat }) => {
    const { title, _id, image, regEnd, description } = dat;

    const todayDate = new Date();
    const regEndDate = new Date(regEnd);
    const remainingTime = regEndDate - todayDate;

    const isOver = remainingTime <= 0;
    const daysLeft = Math.ceil(remainingTime / (1000 * 60 * 60 * 24));

    return (
        <div className="card bg-white h-[430px] rounded-xl shadow hover:shadow-md relative transition duration-300">
            <figure className="relative">
                <img
                    src={image}
                    alt="Session"
                    className="w-full h-60 object-cover rounded-t-xl"
                />
                {!isOver ? (
                    <div className="absolute top-3 left-3 bg-green-600 text-white px-3 py-1 rounded text-xs font-medium shadow">
                        {daysLeft} Day{daysLeft > 1 ? 's' : ''} left
                    </div>
                ) : (
                    <div className="absolute top-3 left-3 bg-red-600 text-white px-3 py-1 rounded text-xs font-medium shadow">
                        Date Over
                    </div>
                )}
            </figure>

            <div className="card-body p-4 flex flex-col justify-between">
                <div className="text-left">
                    <h3 className="text-lg font-bold mb-1 line-clamp-1">Title: {title}</h3>
                    <p className="text-sm text-gray-700 line-clamp-2">
                        Description: {description || 'No description available'}
                    </p>
                </div>

                <div className="card-actions mt-4 justify-start">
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
    );
};

export default CardsComponents;
