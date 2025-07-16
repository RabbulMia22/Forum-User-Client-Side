import React from 'react'
import useAuth from '../hooks/useAuth';
import { Navigate, useLocation } from 'react-router-dom';
import useUserRole from '../hooks/useUserRole';

function AdminRoute({ children }) {
    const { user, loading } = useAuth();
    const { role, roleLoading } = useUserRole();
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