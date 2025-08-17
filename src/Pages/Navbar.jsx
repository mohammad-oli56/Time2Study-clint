import React, { useContext, useEffect, useState, useMemo } from 'react';
import { Link, NavLink } from 'react-router'; // ✅ react-router-dom ব্যবহার করতে হবে
import { AuthContext } from '../contex/AuthContex';
import axios from 'axios';
import useRole from '../hook/useRole';

const Navbar = () => {
  const { userprofile, handelLogout } = useContext(AuthContext);
  const [userr, setUserr] = useState([]);
  const [loading, setLoading] = useState(true);
  const [role, ] = useRole();
  console.log(role);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_SERVER_URL}/all-userss`)
      .then(res => {
        setUserr(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  // ✅ current user info
  const owner = useMemo(() => {
    if (Array.isArray(userr)) {
      return userr.find(user => user.email === userprofile?.email);
    }
    return null;
  }, [userr, userprofile]);

  // ✅ Common routes
  const publicRoutes = (
    <>
      <NavLink to="/" className="btn">Home</NavLink>
      <NavLink to="/all-session" className="btn">Explore All</NavLink>
      <NavLink to="/tutors" className="btn">Tutors</NavLink>
    </>
  );

  // ✅ Protected routes (only for logged in user)
  const protectedRoutes = (
    <>
      <NavLink to="/dashboard" className="btn">Dashboard</NavLink>
 
      {/* Role-based extra routes */}
      {role === 'student' && (
        <NavLink to="/dashboard/mybookings" className="btn">My Bookings</NavLink>
      )}

      {role === 'tutor' && (
        <NavLink to="/dashboard/mysession" className="btn">My Sessions</NavLink>
      )}

      {role === 'admin' && (
        <NavLink to="/dashboard/admonsession" className="btn">Section Requests</NavLink>
      )}
    </>
  );

  return (
    <div className="sticky top-0 z-50">
      <div className="navbar bg-cyan-200 shadow-sm">
        {/* Navbar Start */}
        <div className="navbar-start ml-12">
          {/* Mobile Dropdown */}
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none"
                viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16" />
              </svg>
            </div>
            <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow">
              {publicRoutes}
              {userprofile?.email && protectedRoutes}
            </ul>
          </div>
          <div className="flex justify-center items-center mb-3">
            <img className="w-6 h-6" src="/src/assets/back2study_logo.jpeg" alt="Logo" />
            <h1 className="hidden sm:inline font-bold text-2xl ml-2">Time2Study</h1>
          </div>
        </div>

        {/* Navbar Center */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 space-x-4">
            {publicRoutes}
            {userprofile?.email && protectedRoutes}
          </ul>
        </div>

        {/* Navbar End */}
        <div className="navbar-end">
          {!userprofile?.email ? (
            <Link to="/login" className="btn">Login</Link>
          ) : (
            <>
              {/* Profile Dropdown */}
              <div className="relative group">
                <div className="btn btn-ghost btn-circle avatar">
                  <div className="w-10 h-10 rounded-full overflow-hidden ring ring-blue-500 ring-offset-base-100 ring-offset-2">
                    <img
                      src={owner?.image || userprofile?.photoURL || 'https://via.placeholder.com/40'}
                      alt="user"
                      className="object-cover w-full h-full"
                    />
                  </div>
                </div>

                {/* Hover Dropdown Content */}
                <ul className="menu menu-sm absolute right-0 bg-base-100 text-green-700 rounded-box z-10 mt-3 w-72 p-2 shadow opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all duration-200">
                  {loading ? (
                    <li><span>Loading profile...</span></li>
                  ) : (
                    <>
                      <li><span><strong>Email:</strong> {userprofile?.email}</span></li>
                      <li><span><strong>Name:</strong> {owner?.name || 'No Name'}</span></li>
                      <li><span><strong>Role:</strong> {owner?.role || 'N/A'}</span></li>
                    </>
                  )}
                </ul>
              </div>

              <button onClick={handelLogout} className="btn btn-warning ml-2">
                Sign-out
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
