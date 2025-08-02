
import React from "react";
import { FaUsers, FaClipboardList, FaBullhorn, FaChartLine, FaCog, FaBell } from "react-icons/fa";
import { MdSecurity, MdDashboard } from "react-icons/md";
import useAxiosSecure from "../../hook/useAxiosSecure";
import { useQuery } from "@tanstack/react-query";
import useRole from "../../hook/useRole";
import { useState } from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";

function AdminHome() {
  const axiosSecure = useAxiosSecure();
  const { role, roleLoading } = useRole();
  const [seeUser, setSeeUser] = useState([]);
  const { data: user = [], isLoading } = useQuery({
    queryKey: ['allusers'],
    queryFn: async () => {
      const res = await axiosSecure.get('/allusers');
      return res.data;
    }
  });
  useEffect(() => {
    if (user && role) {
      const filteredUsers = user.filter(u => u.role === "user");
      setSeeUser(filteredUsers);
    }
  }, [user, role]);
  console.log("user:", seeUser.length);


  if (isLoading) {
    return <div className="flex justify-center items-center min-h-screen">Loading...</div>;
  }


  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-800 text-white p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header with navigation */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-200">
              Admin Dashboard
            </h1>
            <p className="text-sm text-purple-200">Last login: Today at {new Date().toLocaleTimeString()}</p>
          </div>
          <div className="flex items-center space-x-4">
            <button className="p-2 rounded-full bg-purple-700 hover:bg-purple-600 transition-all">
              <FaBell className="text-lg" />
            </button>
            <div className="flex items-center space-x-2 bg-purple-800/50 px-4 py-2 rounded-full">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500"></div>
              <span className="font-medium">Admin</span>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
         <Link to="/dashboard/allusers"><StatCard title="TotalUsers" value={seeUser.length} change="+12%" icon={<FaUsers />} /></Link>
          <StatCard title="New Posts" value="342" change="+5%" icon={<FaClipboardList />} />
          <StatCard title="Active Today" value="892" change="+8%" icon={<FaChartLine />} />
          <Link to="/dashboard/reports">
           <StatCard title="Reports" value="23" change="-3%" icon={<MdSecurity />} />
          </Link>
          
        </div>

        {/* Main Dashboard cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Users */}
          <DashboardCard
            icon={<FaUsers className="text-4xl" />}
            title="User Management"
            description="Manage all user accounts and permissions"
            buttonText={<Link to="/dashboard/allusers">View Users</Link>}
            gradient="from-indigo-500 to-purple-600"
          />

          {/* Posts */}
          <DashboardCard
            icon={<FaClipboardList className="text-4xl" />}
            title="Content Moderation"
            description="Review and manage forum posts"
            buttonText="Moderate"
            gradient="from-rose-500 to-pink-600"
          />

          {/* Announcements */}
          <DashboardCard
            icon={<FaBullhorn className="text-4xl" />}
            title="Announcements"
            description="Create platform-wide announcements"
            buttonText={<Link to="/dashboard/announcement">Create News</Link>}
            gradient="from-amber-500 to-orange-600"
          />
        </div>

        {/* Bottom row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 p-6 rounded-2xl border border-gray-700/50 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <MdDashboard className="text-purple-400" /> Recent Activity
              </h2>
              <button className="text-xs text-purple-300 hover:text-white">View All</button>
            </div>
            <div className="space-y-4">
              <ActivityItem time="2 min ago" action="User 'johndoe' was promoted to moderator" />
              <ActivityItem time="15 min ago" action="Post 'Welcome to the forum' was pinned" />
              <ActivityItem time="1 hour ago" action="New user 'alice123' registered" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 p-6 rounded-2xl border border-gray-700/50 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <FaCog className="text-cyan-400" /> Quick Actions
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <QuickAction icon={<FaUsers />} text="Add User" />
              <QuickAction icon={<FaClipboardList />} text="Review Posts" />
              <QuickAction icon={<FaBullhorn />} text="Send Alert" />
              <QuickAction icon={<MdSecurity />} text="Security" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Reusable components
const StatCard = ({ title, value, change, icon }) => (
  <div className="bg-gray-800/40 p-4 rounded-xl border border-gray-700/50 backdrop-blur-sm hover:bg-gray-700/50 transition-all">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-sm text-gray-400">{title}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
      <div className="p-2 rounded-lg bg-purple-900/30 text-purple-300">
        {icon}
      </div>
    </div>
    <p className={`text-xs mt-2 ${change.startsWith('+') ? 'text-green-400' : 'text-rose-400'}`}>
      {change} from yesterday
    </p>
  </div>
);

const DashboardCard = ({ icon, title, description, buttonText, gradient }) => (
  <div className={`bg-gradient-to-br ${gradient} p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1`}>
    <div className="flex flex-col h-full">
      <div className="mb-6 p-3 bg-white/10 w-max rounded-xl">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-sm text-white/80 mb-6">{description}</p>
      <button className="mt-auto w-full py-2 px-4 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-all backdrop-blur-sm">
        {buttonText}
      </button>
    </div>
  </div>
);

const ActivityItem = ({ time, action }) => (
  <div className="flex items-start gap-3">
    <div className="mt-1 w-2 h-2 rounded-full bg-purple-400"></div>
    <div>
      <p className="text-sm">{action}</p>
      <p className="text-xs text-gray-400">{time}</p>
    </div>
  </div>
);

const QuickAction = ({ icon, text }) => (
  <button className="flex flex-col items-center justify-center p-4 bg-gray-700/30 hover:bg-gray-600/50 rounded-xl transition-all group">
    <div className="p-3 mb-2 rounded-lg bg-purple-900/30 text-purple-300 group-hover:text-white group-hover:bg-purple-800/50 transition-all">
      {icon}
    </div>
    <span className="text-sm">{text}</span>
  </button>
);

export default AdminHome;