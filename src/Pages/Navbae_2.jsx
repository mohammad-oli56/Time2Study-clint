import React, { useContext, useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router';
import { IoMenu } from 'react-icons/io5';
import { AuthContext } from '../contex/AuthContex';
import axios from 'axios';
import Loading from '../Components/Loding';

const Navbae_2 = () => {
  const { userprofile, handelLogout } = useContext(AuthContext);
  const [userr, setUserr] = useState([]);
  const [loading, setLoading] = useState(true);

  // Find owner details from DB by email
  const owner = userr.find(user => userprofile?.email === user.email);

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
 
  if(loading)return <Loading></Loading>

  return (
    <div className="navbar bg-cyan-50 sticky top-0 z-50 shadow-sm">
      <div className="navbar-start">
        {/* Mobile Drawer */}
        <div className="drawer lg:hidden mb-3.5 mr-2.5">
          <input id="my-drawer" type="checkbox" className="drawer-toggle" />
          <div className="drawer-content">
            <label htmlFor="my-drawer" className="drawer-button">
              <IoMenu size={25} />
            </label>
          </div>
          <div className="drawer-side">
            <label htmlFor="my-drawer" className="drawer-overlay" />
            <ul className="menu bg-base-200 text-base-content min-h-full w-80 p-4">
              <NavLink to="/" className="btn">Home</NavLink>
              <NavLink to="/all-session" className="btn">Explore All</NavLink>
              <NavLink to="/help-center" className="btn">Help Center</NavLink>
            </ul>
          </div>
        </div>

        {/* Logo */}
        <div className="flex items-center mb-3">
          <img className="w-6 h-6" src="src/assets/back2study_logo.jpeg" alt="Logo" />
          <h1 className="hidden sm:inline font-bold text-2xl ml-2">Time2Study</h1>
        </div>
      </div>

      {/* Desktop Menu */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 space-x-4">
          <NavLink to="/" className="btn">Home</NavLink>
          <NavLink to="/all-session" className="btn">Explore All</NavLink>
        </ul>
      </div>

      {/* Right Side - User Profile */}
      <div className="navbar-end">
        {!userprofile?.email ? (
          <Link to="/login" className="btn">Login</Link>
        ) : (
          <>
            {/* Profile Avatar with Hover Dropdown */}
            <div className="relative group">
              <div className="btn btn-ghost btn-circle avatar">
                <div className="w-10 h-10 rounded-full overflow-hidden ring ring-blue-500 ring-offset-base-100 ring-offset-2">
                  <img
                    src={
                      owner?.image || userprofile?.photoURL || 'https://via.placeholder.com/40'
                    }
                    alt="user"
                    className="object-cover w-full h-full"
                  />
                </div>
              </div>
              <ul className="menu menu-sm absolute right-0 bg-base-100 text-green-700 rounded-box z-10 mt-3 w-72 p-2 shadow opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all duration-200">
                <li><span><strong>Email:</strong> {userprofile?.email}</span></li>
                <li><span><strong>Name:</strong> {owner?.name || userprofile?.displayName || 'No Name'}</span></li>
              </ul>
            </div>

            <button onClick={handelLogout} className="btn btn-warning ml-2">Sign-out</button>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbae_2;
