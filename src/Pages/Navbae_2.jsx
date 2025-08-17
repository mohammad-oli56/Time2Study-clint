import React, { useContext, useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router'; // ✅ fixed router import
import { IoMenu, IoBookOutline, IoCreateOutline, IoDocumentTextOutline } from "react-icons/io5";
import { MdOutlineEventNote, MdDashboardCustomize, MdUploadFile, MdOutlineViewList, MdDashboard } from "react-icons/md";
import { FaChalkboardTeacher, FaUsers, FaRegQuestionCircle } from "react-icons/fa";
import { RiFolderUserLine } from "react-icons/ri";
import { AuthContext } from '../contex/AuthContex';
import axios from 'axios';
import Loading from '../Components/Loding';
import useRole from '../hook/useRole';

const Navbae_2 = () => {
  const { userprofile, handelLogout } = useContext(AuthContext);
  const [userr, setUserr] = useState([]);
  const [loading, setLoading] = useState(true);
  const [role, isloading] = useRole();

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

  if (loading || isloading) return <Loading />;

  const owner = Array.isArray(userr)
    ? userr.find(user => userprofile?.email === user.email)
    : null;

  return (
    <div className="navbar bg-cyan-50 sticky top-0 z-50 shadow-sm">
      {/* Navbar Start */}
      <div className="navbar-start">
        {/* Mobile Drawer */}
        <div className="drawer lg:hidden mb-3.5">
          <input id="my-drawer" type="checkbox" className="drawer-toggle" />
          <div className="drawer-content">
            <label htmlFor="my-drawer" className="drawer-button">
              <IoMenu size={25} />
            </label>
          </div>
          <div className="drawer-side">
            <label htmlFor="my-drawer" className="drawer-overlay" />
            <ul className="menu bg-base-200 text-base-content min-h-full w-80 p-4">
              {/* Student Dashboard */}
              {role === 'student' && (
                <div>
                  <h1 className="text-center font-semibold text-gray-600 mb-2">My Dashboard</h1>
                  <NavLink to="/dashboard/mybookings" className="btn flex items-center gap-2"><IoBookOutline /> My Bookings</NavLink>
                  <NavLink to="/dashboard/crearnote" className="btn flex items-center gap-2"><IoCreateOutline /> Create Note</NavLink>
                  <NavLink to="/dashboard/mynote" className="btn flex items-center gap-2"><MdOutlineEventNote /> My Notes</NavLink>
                  <NavLink to="/dashboard/materials" className="btn flex items-center gap-2"><IoDocumentTextOutline /> My Materials</NavLink>
                  <NavLink to="/dashboard/becometutor" className="btn text-black flex items-center gap-2"><FaChalkboardTeacher /> Become a Tutor</NavLink>
                </div>
              )}

              {/* Tutor Dashboard */}
              {role === 'tutor' && (
                <div>
                  <h1 className="text-center font-semibold text-gray-600 mt-4 mb-2">Tutor Dashboard</h1>
                  <NavLink to="/dashboard/creatsession" className="btn flex items-center gap-2"><FaChalkboardTeacher /> Create Session</NavLink>
                  <NavLink to="/dashboard/mysession" className="btn flex items-center gap-2"><MdDashboardCustomize /> My Sessions</NavLink>
                  <NavLink to="/dashboard/upload" className="btn flex items-center gap-2"><MdUploadFile /> Upload Materials</NavLink>
                  <NavLink to="/dashboard/viewmaterials" className="btn flex items-center gap-2"><MdOutlineViewList /> View Materials</NavLink>
                  <NavLink to="/dashboard/reject" className="btn flex items-center gap-2"><MdOutlineViewList /> Rejected Sessions</NavLink>
                </div>
              )}

              {/* Admin Dashboard */}
              {role === 'admin' && (
                <div>
                  <h1 className="text-center font-semibold text-gray-600 mt-4 mb-2">Admin Dashboard</h1>
                  <NavLink to="/dashboard/viewAllusers" className="btn flex items-center gap-2"><FaUsers /> All Users</NavLink>
                  <NavLink to="/dashboard/admonsession" className="btn flex items-center gap-2"><FaChalkboardTeacher /> All Sessions</NavLink>
                  <NavLink to="/dashboard/request" className="btn flex items-center gap-2"><RiFolderUserLine /> Requests</NavLink>
                  <NavLink to="/dashboard/viewAllmaterials" className="btn flex items-center gap-2"><IoDocumentTextOutline /> All Materials</NavLink>
                  <NavLink to="/dashboard/session-request" className="btn flex items-center gap-2"><IoDocumentTextOutline /> Session Request</NavLink>
                </div>
              )}

              <hr className="border border-gray-300 border-dashed my-3" />
              <NavLink to="/dashboard/profile" className="btn flex items-center gap-2"><FaRegQuestionCircle /> Profile</NavLink>
              <NavLink to="/dashboard/overview" className="btn flex items-center gap-2"><MdDashboard /> Overview</NavLink>
                <NavLink to="/dashboard/help" className="btn flex items-center gap-2"><FaRegQuestionCircle /> Help Center</NavLink>

              {/* Common Links */}
              {/* <div className="flex flex-col gap-2">
                
                <NavLink to="/dashboard/overview" className="btn flex items-center gap-2"><MdDashboard /> Overview</NavLink>
                <NavLink to="/dashboard/help" className="btn flex items-center gap-2"><FaRegQuestionCircle /> Help Center</NavLink>
              </div> */}
            </ul>
          </div>
        </div>

        {/* Logo */}
        <div className="flex items-center mb-3 lg:ml-4">
          <img className="w-6 h-6" src="/src/assets/back2study_logo.jpeg" alt="Logo" />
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

      {/* User Profile */}
      <div className="navbar-end">
        {!userprofile?.email ? (
          <Link to="/login" className="btn">Login</Link>
        ) : (
          <>
            <div className="relative group">
              <div className="btn btn-ghost btn-circle avatar">
                <div className="w-10 h-10 rounded-full overflow-hidden ring ring-blue-500 ring-offset-base-100 ring-offset-2">
                  <img src={owner?.image || userprofile?.photoURL || 'https://via.placeholder.com/40'} alt="user" className="object-cover w-full h-full" />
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
