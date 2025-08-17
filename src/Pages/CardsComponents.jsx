import React from 'react';
import { Link } from 'react-router'; // ✅ Corrected import for React Router v6
// Optional fallback image

const CardsComponents = ({ dat }) => {
    const { title, _id, image, regEnd, description } = dat;

    const todayDate = new Date();
    const regEndDate = new Date(regEnd);
    const remainingTime = regEndDate - todayDate;

    const isOver = remainingTime <= 0;
    const daysLeft = Math.max(0, Math.ceil(remainingTime / (1000 * 60 * 60 * 24)));

    return (
        <div className="card bg-white h-[430px] rounded-xl shadow-md hover:shadow-lg transition duration-300 flex flex-col">
            {/* Image Section */}
            <figure className="relative h-60 overflow-hidden rounded-t-xl">
                <img
                    src={image }
                    alt={title || "Session"}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div
                    className={`absolute top-3 left-3 px-3 py-1 rounded text-xs font-medium shadow
                        ${isOver ? 'bg-red-600 text-white' : 'bg-green-600 text-white'}`}
                >
                    {!isOver
                        ? `${daysLeft} Day${daysLeft > 1 ? 's' : ''} left`
                        : 'Date Over'}
                </div>
            </figure>

            {/* Card Body */}
            <div className="card-body p-4 flex flex-col justify-between flex-1">
                <div className="mb-3">
                    <h3 className="text-lg font-bold mb-1 line-clamp-2">{title || 'No Title'}</h3>
                    <p className="text-sm text-gray-700 line-clamp-3">
                        {description || 'No description available'}
                    </p>
                </div>

                {/* Actions */}
                <div className="mt-auto">
                    {isOver ? (
                        <button
                            className="btn w-full bg-gray-300 text-red-600 cursor-not-allowed"
                            disabled
                        >
                            Date Over
                        </button>
                    ) : (
                        <Link to={`/details/${_id}`}>
                            <button className="btn btn-primary w-full">View Details</button>
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CardsComponents;
