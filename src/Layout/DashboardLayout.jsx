import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { CgProfile } from "react-icons/cg";
import {
  FaHome,
  FaUserShield, FaUsersCog, FaExclamationTriangle, FaBullhorn,
  FaUserEdit,
  FaPlus,
  FaRegNewspaper,
} from 'react-icons/fa';
import { FiLogOut } from 'react-icons/fi';
import { RiMenu2Line, RiCloseLine } from 'react-icons/ri';
import useRole from '../hook/useRole';
import AdminHome from '../pages/Dashboard/AdminHome';

function DashboardLayout() {
  const linkClasses = ({ isActive }) =>
    isActive
      ? 'flex items-center gap-4 p-4 text-white bg-gradient-to-r from-purple-600 to-blue-600 font-medium rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl'
      : 'flex items-center gap-4 p-4 text-gray-400 hover:text-white hover:bg-gray-800 rounded-xl transition-all duration-300';

  const { role, roleLoading } = useRole();

  return (
    <div className="drawer lg:drawer-open bg-gray-900">
      <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />

      {/* Page content */}
      <div className="drawer-content flex flex-col min-h-screen">
        {/* Mobile Navbar - Dark Theme */}
        <div className="navbar bg-gray-800 text-white lg:hidden sticky top-0 z-50 shadow-lg border-b border-gray-700">
          <div className="flex-none">
            <label htmlFor="my-drawer-2" className="btn btn-ghost btn-circle swap swap-rotate">
              <input type="checkbox" />
              <RiMenu2Line className="swap-off fill-current w-6 h-6" />
              <RiCloseLine className="swap-on fill-current w-6 h-6" />
            </label>
          </div>
          <div className="flex-1 px-2 mx-2">
            <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Dashboard</span>
          </div>
          <div className="flex-none">
            <button className="btn btn-ghost btn-circle">
              <div className="avatar online">
                <div className="w-8 rounded-full ring ring-purple-500 ring-offset-base-100 ring-offset-2">
                  <img src="https://placeimg.com/192/192/people" alt="profile" />
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Main Content - Dark Background */}
        <main className="flex-1 p-4 md:p-6 bg-gray-900 text-gray-100">
          <Outlet />
        </main>
      </div>

      {/* Sidebar - Dark Theme */}
      <div className="drawer-side">
        <label htmlFor="my-drawer-2" aria-label="close sidebar" className="drawer-overlay"></label>
        <div className="menu bg-gray-900 text-gray-300 w-80 min-h-full flex flex-col border-r border-gray-700">
          {/* Sidebar Header */}
          <div className="p-6 pb-2 md:mt-0 mt-12 flex flex-col items-center border-b border-gray-700">
            <div className="avatar mb-4">
              <div className="w-24 rounded-full ring ring-purple-500 ring-offset-base-100 ring-offset-2">
                <img src="https://placeimg.com/192/192/people" alt="user avatar" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-white">John Doe</h3>
            <p className="text-sm text-purple-400">Admin User</p>
          </div>

          {/* Navigation Links */}
          <ul className="flex-1 px-4 py-6 space-y-2">
            <li>
              <NavLink to="/" className={linkClasses}>
                <FaHome className="text-xl text-purple-400" />
                <span className="text-lg">Home</span>
              </NavLink>
            </li>
            {
              !roleLoading && role === 'user' &&
              <>
                <li>
                  <NavLink to="/dashboard/myprofile" className={linkClasses}>
                    <FaUserEdit className="text-xl text-purple-400" />
                    <span className="text-lg">My Profile</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/dashboard/addpost" className={linkClasses}>
                    <FaPlus className="text-xl text-purple-400" />
                    <span className="text-lg">Add Post</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/dashboard/myposts" className={linkClasses}>
                    <FaRegNewspaper className="text-xl text-purple-400" />
                    <span className="text-lg">My Posts</span>
                  </NavLink>
                </li>
              </>
            }
            {
              !roleLoading && role === 'admin' && (
                <>
                  <li>
                    <NavLink to="/dashboard/adminprofile" className={linkClasses}>
                      <CgProfile className="text-xl text-purple-400" />
                      <span className="text-lg">Admin Profile</span>
                    </NavLink>
                  </li>

                  <li>
                    <NavLink to="/dashboard/makeadmin" className={linkClasses}>
                      <FaUserShield className="text-xl text-purple-400" />
                      <span className="text-lg">Make Admin</span>
                    </NavLink>
                  </li>

                  <li>
                    <NavLink to="/dashboard/manage-users" className={linkClasses}>
                      <FaUsersCog className="text-xl text-purple-400" />
                      <span className="text-lg">Manage Users</span>
                    </NavLink>
                  </li>

                  <li>
                    <NavLink to="/dashboard/reported-comments" className={linkClasses}>
                      <FaExclamationTriangle className="text-xl text-purple-400" />
                      <span className="text-lg">Reported Comments</span>
                    </NavLink>
                  </li>

                  <li>
                    <NavLink to="/dashboard/announcement" className={linkClasses}>
                      <FaBullhorn className="text-xl text-purple-400" />
                      <span className="text-lg">Make Announcement</span>
                    </NavLink>
                  </li>

                </>
              )
            }
          </ul>

          {/* Sidebar Footer */}
          {/* <div className="p-4 border-t border-gray-700">
            <button className="flex items-center gap-4 p-4 text-gray-400 hover:text-white hover:bg-gray-700 rounded-xl transition-all duration-300 w-full">
              <FiLogOut className="text-xl" />
              <span className="text-lg">Logout</span>
            </button>
          </div> */}
        </div>
      </div>
    </div>
  );
}

export default DashboardLayout;