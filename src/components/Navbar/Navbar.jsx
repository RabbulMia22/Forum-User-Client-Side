// Navbar.jsx
import React from 'react';
import { FaBell, FaBars } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';

function Navbar() {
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
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm">
                    FX
                  </div>
                  ForumX
                </div>
              </div>
            </div>

            {/* Center nav (visible on desktop) */}
            <div className="navbar-center hidden lg:flex">
              <ul className="menu menu-horizontal px-1 font-medium text-base">
                <li><NavLink to="/" className="btn btn-ghost">Home</NavLink></li>
                <li><NavLink to="/membership" className="btn btn-ghost">Membership</NavLink></li>
              </ul>
            </div>

            {/* Right section */}
            <div className="navbar-end flex items-center gap-3">
              <button className="btn btn-ghost btn-circle">
                <FaBell className="text-lg" />
              </button>
              <button className="btn btn-primary btn-sm">Join Us</button>
              <div className="avatar">
                <div className="w-10 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                  <img src="https://i.pravatar.cc/100" alt="Profile" />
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
        </ul>
      </div>
    </div>
  );
}

export default Navbar;
