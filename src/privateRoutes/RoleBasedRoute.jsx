import React from "react";
import { Navigate } from "react-router-dom";
import useRole from "../hook/useRole";

const RoleBasedRoute = () => {
  const { role, roleLoading } = useRole();

  if (roleLoading) return <p>Loading...</p>;

  if (role === "admin") {
    return <Navigate to="/dashboard/adminhome" replace />;
  } else if (role === "user") {
    return <Navigate to="/dashboard/myprofile" replace />;
  } else {
    return <Navigate to="/login" replace />;
  }
};

export default RoleBasedRoute;
