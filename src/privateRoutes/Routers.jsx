import React from 'react'
import { Navigate, useLocation } from 'react-router-dom';
import useAuth from '../hook/useAuth';

function Routers({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();
  
   
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p>Loading...</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}

export default Routers