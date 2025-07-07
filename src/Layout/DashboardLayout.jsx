import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

import {
  FaHome,
  FaBox,
  FaCreditCard,
  FaMapMarkedAlt,
  FaUserEdit,
  FaMotorcycle,
  FaUserClock,
  FaCheckCircle,
  FaWallet 

} from 'react-icons/fa';


function DashboardLayout() {
  const linkClasses = ({ isActive }) =>
    isActive
      ? 'flex items-center gap-3 p-3 text-white bg-blue-600 font-semibold rounded-lg transition-all duration-200 shadow-md'
      : 'flex items-center gap-3 p-3 text-gray-300 hover:text-white hover:bg-gray-700 rounded-lg transition-all duration-200';

  
 


  return (
    <div className="drawer lg:drawer-open">
      <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content flex flex-col">
        {/* Navbar */}
        <div className="navbar bg-base-300 w-full lg:hidden">
          <div className="flex-none">
            <label htmlFor="my-drawer-2" aria-label="open sidebar" className="btn btn-square btn-ghost">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                className="inline-block h-6 w-6 stroke-current"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                ></path>
              </svg>
            </label>
          </div>
          <div className="mx-2 flex-1 px-2">Navbar Title</div>
        </div>

        {/* Page content */}
        <Outlet />
      </div>

      <div className="drawer-side">
        <label htmlFor="my-drawer-2" aria-label="close sidebar" className="drawer-overlay"></label>
        <ul className="menu bg-base-200 text-base-content min-h-full w-80 p-4">
          
          <li>
            <NavLink to="/" className={linkClasses}>
              <FaHome className="text-xl" />
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/dashboard/myParcels" className={linkClasses}>
              <FaBox className="text-xl" />
              My Parcels
            </NavLink>
          </li>
          <li>
            <NavLink to="/dashboard/paymentHistory" className={linkClasses}>
              <FaCreditCard className="text-xl" />
              Payment History
            </NavLink>
          </li>
          <li>
            <NavLink to="/dashboard/track" className={linkClasses}>
              <FaMapMarkedAlt className="text-xl" />
              Track A Package
            </NavLink>
          </li>
          <li>
            <NavLink to="/dashboard/profile" className={linkClasses}>
              <FaUserEdit className="text-xl" />
              Update Profile
            </NavLink>
          </li>

          {/* Show rider links only if the user is a rider */}
          
        </ul>
      </div>
    </div>
  );
}

export default DashboardLayout;
