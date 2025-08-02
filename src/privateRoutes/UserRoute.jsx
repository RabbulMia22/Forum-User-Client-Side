import React from 'react'
import useAuth from '../hook/useAuth';
import useRole from '../hook/useRole';
import { Navigate, useLocation } from 'react-router-dom';

function UserRoute({children}) {
 const { user, loading } = useAuth();
    const { role, roleLoading } = useRole();
    const location = useLocation();
   
  if (loading || roleLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p>Loading...</p>
      </div>
    );
  }
    if (!user || role !== 'user') {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

  return children;
}

export default UserRoute