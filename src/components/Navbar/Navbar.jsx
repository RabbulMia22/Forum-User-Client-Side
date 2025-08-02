// Navbar.jsx
import React from 'react';
import { FaBell, FaBars } from 'react-icons/fa';
import { Link, NavLink } from 'react-router-dom';
import Logo from '../logo/Logo';
import useAuth from '../../hook/useAuth';
import AnnouncementNotification from '../AnnouncementNotification/AnnouncementNotification';
import { useQueryClient } from '@tanstack/react-query';

function Navbar() {
  const {user, logout} = useAuth();
  const queryClient = useQueryClient();
  


  const handleLogout = () => {
    logout()
      .then(() => {
        console.log("User logged out successfully");
        queryClient.clear();
      })
      .catch((error) => {
        console.error("Error logging out:", error);
      });
  };

  return (
    <div className="drawer z-50">
      <input id="navbar-drawer" type="checkbox" className="drawer-toggle" />

      {/* Main content with max width */}
      <div className="drawer-content">
        <div className="bg-base-100 shadow-md px-4">
          <div className="navbar max-w-7xl mx-auto">
            {/* Left: Logo + Hamburger */}
            <div className="navbar-start">
              <div className="flex items-center gap-2">
                <label htmlFor="navbar-drawer" className="btn btn-ghost lg:hidden">
                  <FaBars className="text-lg" />
                </label>
                <div className="flex items-center gap-2 text-xl font-bold">
                  <Logo />
                </div>
              </div>
            </div>

            {/* Center nav (visible on desktop) */}
            <div className="navbar-center hidden lg:flex">
              <ul className="menu menu-horizontal px-1 font-medium text-base">
                <li><NavLink to="/" className="btn btn-ghost">Home</NavLink></li>
                
                <li>
                  {
                    user ? <button onClick={handleLogout} className="btn btn-ghost">Sign out</button> : <NavLink to="/login" className="btn btn-ghost">Sigin</NavLink>
                  }
                </li>
                <li><NavLink to="/membership" className="btn btn-ghost">MembarShip</NavLink></li>
                <li><NavLink to="/register" className="btn btn-ghost">Register</NavLink></li>
                <li><NavLink to="/dashboard" className="btn btn-ghost">Dashboard</NavLink></li>
              </ul>
            </div>

            {/* Right section */}
            <div className="navbar-end flex items-center gap-3">
              <div> <AnnouncementNotification /> </div>
             <Link to="/login"> <button className="btn btn-primary btn-sm">Join Us</button></Link>
              <div className="avatar">
                <div className="w-10 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                  <img src={user?.photoURL } alt="Profile" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Drawer content on left (mobile menu) */}
      <div className="drawer-side">
        <label htmlFor="navbar-drawer" className="drawer-overlay"></label>
        <ul className="menu p-4 w-64 min-h-full bg-base-200 text-base-content">
          <h2 className="text-lg font-bold mb-2">Menu</h2>
          <li><NavLink to="/" className="btn btn-ghost justify-start">Home</NavLink></li>
          <li><NavLink to="/membership" className="btn btn-ghost justify-start">Membership</NavLink></li>
          <li><NavLink to="/login" className="btn btn-ghost">Sigin</NavLink></li>
          <li><NavLink to="/register" className="btn btn-ghost">Register</NavLink></li>
          <li><NavLink to="/dashboard" className="btn btn-ghost">Dashboard</NavLink></li>
        </ul>
      </div>
    </div>
  );
}

export default Navbar;
