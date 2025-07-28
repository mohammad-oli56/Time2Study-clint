import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router';
import { AuthContext } from '../contex/AuthContex';

const Navbar = () => {
    const { userprofile, handelLogout } = useContext(AuthContext)
    return (
        <div>
            <div className="navbar bg-cyan-50  sticky top-0 z-50 shadow-sm">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            <NavLink to="/" className="btn">Home</NavLink>
                            <NavLink to="/all-session" className="btn">Explore All</NavLink>
                            <NavLink to="/tutors" className="btn">Tutors</NavLink>
                            {userprofile?.email && <NavLink to="/dashboard" className="btn">Dashboard</NavLink>}

                            <NavLink to="/" className="btn">Help Center</NavLink>
                        </ul>
                    </div>
                    <div className="flex justify-center items-center mb-3">
                        <img className="w-6 h-6" src="src/assets/back2study_logo.jpeg" alt="Logo" />
                        <h1 className="hidden sm:inline font-bold text-2xl">Time2Study</h1>
                    </div>
                </div>


                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1 space-x-4">
                        <NavLink to="/" className="btn">Home</NavLink>
                        <NavLink to="/all-session" className="btn">Explore All</NavLink>
                        <NavLink to="/tutors" className="btn">Tutors</NavLink>
                        {userprofile?.email && <NavLink to="/dashboard" className="btn">Dashboard</NavLink>}

                        <NavLink to="/" className="btn">Help Center</NavLink>



                    </ul>
                </div>



                <div className="navbar-end">
                    {!userprofile?.email ? (
                        <>
                            <Link to="/login" className="btn">Login</Link>

                        </>
                    ) : (
                        <>
                            {/* Profile Avatar with Hover Dropdown */}
                            <div className="relative group">
                                <div className="btn btn-ghost btn-circle avatar">
                                    <div className="w-10 h-10 rounded-full overflow-hidden ring ring-blue-500 ring-offset-base-100 ring-offset-2">
                                        <img
                                            src={userprofile?.photoURL || 'https://via.placeholder.com/40'}
                                            alt="user"
                                            className="object-cover w-full h-full"
                                        />
                                    </div>
                                </div>
                                <ul className="menu menu-sm absolute right-0 bg-base-100 text-green-700 rounded-box z-10 mt-3 w-72 p-2 shadow opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all duration-200">
                                    <li><span><strong>Email:  </strong> {userprofile?.email}</span></li>
                                    <li><span><strong>Name:</strong> {userprofile?.displayName || 'No Name'}</span></li>

                                </ul>
                            </div>

                            <button
                                onClick={handelLogout}
                                className="btn btn-warning"
                            >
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