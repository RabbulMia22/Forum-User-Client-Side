import React from "react";
import useRole from "../../hook/useRole";
import AdminHome from "../../pages/Dashboard/AdminHome";
import UserHome from "../../pages/Dashboard/UserHome";

const DashboardHome = () => {
  const { role, roleLoading } = useRole();

  if (roleLoading) return <p>Loading...</p>;

  if (role === "admin") {
    return <AdminHome />;
  } else if (role === "user") {
    return <UserHome />; // or create a UserDashboardHome component if you want a separate landing page
  } else {
    return <p>Unauthorized: You do not have access to this page.</p>;
  }
};

export default DashboardHome;
