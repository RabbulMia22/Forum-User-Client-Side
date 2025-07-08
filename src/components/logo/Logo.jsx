// components/LogoSection.jsx
import React from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.png"; // Adjust the path as necessary

const Logo = () => {
  return (
    <Link
      to="/"
      className="flex items-center gap-3 text-xl font-bold text-gray-800 dark:text-white"
    >
      <img src={logo} alt="Forum Logo" className="w-10 h-10 object-contain" />
      <div>
        <span className="block leading-tight">FORUM</span>
        
      </div>
    </Link>
  );
};

export default Logo;
