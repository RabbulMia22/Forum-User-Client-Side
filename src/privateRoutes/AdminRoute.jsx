import React from 'react'
import { Navigate, useLocation } from 'react-router-dom';

import useAuth from '../hook/useAuth';
import useRole from '../hook/useRole';

function AdminRoute({ children }) {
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
    if (!user || role !== 'admin') {
        return <Navigate to="/forbidden" state={{ from: location }} replace />;
    }

  return children;
}

export default AdminRoute