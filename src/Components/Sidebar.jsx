import React from 'react';
import { NavLink } from 'react-router';
import { IoBookOutline, IoCreateOutline, IoDocumentTextOutline } from 'react-icons/io5';
import { FaChalkboardTeacher, FaUsers, FaHome, FaRegQuestionCircle } from 'react-icons/fa';
import { MdUploadFile, MdOutlineViewList, MdDashboardCustomize, MdOutlineEventNote, MdDashboard } from 'react-icons/md';
import { RiFolderUserLine } from 'react-icons/ri';
import useRole from '../hook/useRole';
import Loading from './Loding';

const Sidebar = () => {
    const [role, isloading] = useRole()
    // console.log(role,isloading)
    if (isloading) return <Loading></Loading>
    return (
        <div className="">
            <label htmlFor="" aria-label="close sidebar" className="drawer-overlay"></label>
            <div className="flex flex-col justify-between menu bg-gray-50 text-base-content min-h-[calc(100vh-75px)] w-72 p-3 shadow-md">
                <div className="flex flex-col gap-2">

                    {
                        role === 'student' && <div>
                            <h1 className="text-center font-semibold text-gray-600 mb-2">My Dashboard</h1>
                            <NavLink to="/dashboard/mybookings" className="btn flex items-center gap-2">
                                <IoBookOutline /> My Bookings
                            </NavLink>
                            <NavLink to="/dashboard/crearnote" className="btn flex items-center gap-2">
                                <IoCreateOutline /> Create Note
                            </NavLink>
                            <NavLink to="/dashboard/mynote" className="btn flex items-center gap-2">
                                <MdOutlineEventNote /> My Notes
                            </NavLink>
                            <NavLink to="/dashboard/materials" className="btn flex items-center gap-2">
                                <IoDocumentTextOutline /> My Materials
                            </NavLink>
                            <NavLink
                                to="/dashboard/becometutor"
                                className="btn  text-black flex items-center gap-2">
                                <FaChalkboardTeacher className="text-lg" /> Become a Tutor
                            </NavLink>
                        </div>
                    }
                    {/*   */}
                    {role === 'tutor' &&
                        <div>
                            <h1 className="text-center font-semibold text-gray-600 mt-4 mb-2">Tutor Dashboard</h1>
                            <NavLink to="/dashboard/creatsession" className="btn flex items-center gap-2">
                                <FaChalkboardTeacher /> Create Session
                            </NavLink>
                            <NavLink to="/dashboard/mysession" className="btn flex items-center gap-2">
                                <MdDashboardCustomize /> My Sessions
                            </NavLink>
                            <NavLink to="/dashboard/upload" className="btn flex items-center gap-2">
                                <MdUploadFile /> Upload Materials
                            </NavLink>
                            <NavLink to="/dashboard/viewmaterials" className="btn flex items-center gap-2">
                                <MdOutlineViewList /> View Materials
                            </NavLink>
                            <NavLink to="/dashboard/reject" className="btn flex items-center gap-2">
                                <MdOutlineViewList /> Rejected Sessions
                            </NavLink>

                        </div>
                    }
                    {/*   */}
                    {role === 'admin' &&
                        <div>
                            <h1 className="text-center font-semibold text-gray-600 mt-4 mb-2">Admin Dashboard</h1>
                            <NavLink to="/dashboard/viewAllusers" className="btn flex items-center gap-2">
                                <FaUsers /> All Users
                            </NavLink>
                            <NavLink to="/dashboard/admonsession" className="btn flex items-center gap-2">
                                <FaChalkboardTeacher /> All Sessions
                            </NavLink>
                            <NavLink to="/dashboard/request" className="btn flex items-center gap-2">
                                <RiFolderUserLine /> Requests
                            </NavLink>
                            <NavLink to="/dashboard/viewAllmaterials" className="btn flex items-center gap-2">
                                <IoDocumentTextOutline /> All Materials
                            </NavLink>
                            <NavLink to="/dashboard/session-request" className="btn flex items-center gap-2">
                                <IoDocumentTextOutline /> Session Request
                            </NavLink>
                        </div>
                    }


                </div>

                <hr className="border border-gray-300 border-dashed my-3" />

                <div className="flex flex-col gap-2">
                    <NavLink to="/dashboard/profile" className="btn flex items-center gap-2">
                        <FaRegQuestionCircle /> Profile
                    </NavLink>
                    <NavLink to="/dashboard/overview" className="btn flex items-center gap-2">
                        <MdDashboard className="text-lg" /> Overview
                    </NavLink>
                    <NavLink to="/dashboard/help" className="btn flex items-center gap-2">
                        <FaRegQuestionCircle /> Help Center
                    </NavLink>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
