import React from 'react';
import useRole from '../hook/useRole';
import { Navigate } from 'react-router';

const CoustomerRoute = ({children}) => {
   const [role, isloading] = useRole(); // ✅ CALL useRole()

    if (isloading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen space-y-2">
                <h1 className="text-lg font-semibold text-primary">
                    Loading <span className="loading loading-dots loading-md text-primary"></span>
                </h1>
            </div>
        );
    }

    // ✅ যদি রোল customer না হয়, তাহলে হোমে রিডাইরেক্ট
    if (role !== 'customer') {
        return <Navigate to="/" />
    }

    return <>{children}</>;
};

export default CoustomerRoute;