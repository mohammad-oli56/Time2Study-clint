import React, { useContext } from 'react';
import { AuthContext } from '../contex/AuthContex';
import { Navigate, useLocation } from 'react-router';
import Loading from '../Components/Loding';

const Private = ({children}) => {
     const { userprofile, loading } = useContext(AuthContext)
    const location = useLocation()
    // console.log(location.pathname, userprofile)

    if (loading) {
        return <div className="flex flex-col items-center justify-center min-h-screen space-y-2">
            <Loading></Loading>
        </div>
    }

    if (!userprofile?.email) {
        return <Navigate to="/login" state={{ from: location.pathname }} />
    }

    return (
        <div>
             {children}
        </div>
    );
};

export default Private;