import React from 'react';
import { FiMessageSquare, FiUsers, FiTrendingUp, FiBookmark, FiBell, FiUser, FiSearch } from 'react-icons/fi';

function UserHome() {
  // Sample forum data
  const forumStats = [
    { value: '1.2k', label: 'Total Posts', icon: <FiMessageSquare className="text-blue-400" /> },
    { value: '856', label: 'Total Members', icon: <FiUsers className="text-purple-400" /> },
    { value: '24', label: 'Online Now', icon: <FiTrendingUp className="text-emerald-400" /> },
    { value: '48', label: 'New Today', icon: <FiBookmark className="text-amber-400" /> }
  ];

  const recentThreads = [
    { id: 1, title: 'Getting started with React in 2023', category: 'React', replies: 24, views: 156, lastActivity: '2 hours ago' },
    { id: 2, title: 'MERN Stack Authentication Best Practices', category: 'MERN', replies: 18, views: 203, lastActivity: '5 hours ago' },
    { id: 3, title: 'Node.js Performance Optimization Tips', category: 'Node.js', replies: 32, views: 421, lastActivity: '1 day ago' },
    { id: 4, title: 'MongoDB Schema Design Patterns', category: 'MongoDB', replies: 12, views: 187, lastActivity: '2 days ago' }
  ];

  const popularCategories = [
    { name: 'React', threads: 245, icon: '⚛️' },
    { name: 'Node.js', threads: 187, icon: '🟢' },
    { name: 'MongoDB', threads: 132, icon: '🍃' },
    { name: 'Express', threads: 98, icon: '🚂' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Welcome to <span className="text-blue-400">DevForum</span></h1>
            <p className="text-gray-400">Connect with developers worldwide</p>
          </div>
          <div className="flex items-center space-x-3 w-full md:w-auto">
            <div className="relative flex-grow md:flex-grow-0">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search forums..." 
                className="pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button className="p-2 rounded-full bg-gray-800 text-gray-300 hover:bg-gray-700 transition-colors relative">
              <FiBell className="w-5 h-5" />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center text-blue-400 border border-gray-700">
              <FiUser className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {forumStats.map((stat, index) => (
            <div key={index} className="bg-gray-800 rounded-lg p-4 hover:bg-gray-750 transition-colors border border-gray-700">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-400 text-sm font-medium">{stat.label}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                </div>
                <div className="p-2 rounded-lg bg-gray-750">
                  {stat.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Threads */}
          <div className="lg:col-span-2 bg-gray-800 rounded-lg p-4 md:p-6 border border-gray-700">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">Recent Discussions</h2>
              <button className="text-sm text-blue-400 hover:text-blue-300">View All</button>
            </div>
            <div className="space-y-4">
              {recentThreads.map(thread => (
                <div key={thread.id} className="pb-4 border-b border-gray-700 last:border-0">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-xs px-2 py-1 rounded-full bg-blue-900/30 text-blue-400 mb-2 inline-block">
                        {thread.category}
                      </span>
                      <h3 className="font-medium hover:text-blue-400 cursor-pointer">{thread.title}</h3>
                    </div>
                    <span className="text-gray-400 text-sm">{thread.lastActivity}</span>
                  </div>
                  <div className="flex items-center mt-3 text-sm text-gray-400">
                    <span className="mr-4">{thread.replies} replies</span>
                    <span>{thread.views} views</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Popular Categories */}
            <div className="bg-gray-800 rounded-lg p-4 md:p-6 border border-gray-700">
              <h2 className="text-xl font-semibold mb-4">Popular Categories</h2>
              <div className="space-y-3">
                {popularCategories.map((category, index) => (
                  <div key={index} className="flex justify-between items-center p-3 hover:bg-gray-750 rounded-lg transition-colors cursor-pointer">
                    <div className="flex items-center">
                      <span className="mr-3 text-lg">{category.icon}</span>
                      <span>{category.name}</span>
                    </div>
                    <span className="text-sm text-gray-400">{category.threads} threads</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-gray-800 rounded-lg p-4 md:p-6 border border-gray-700">
              <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <button className="w-full flex items-center justify-between p-3 rounded-lg bg-gray-750 text-blue-400 hover:bg-gray-700 transition-colors">
                  <span>Start New Thread</span>
                  <span className="text-xl">+</span>
                </button>
                <button className="w-full flex items-center justify-between p-3 rounded-lg bg-gray-750 text-purple-400 hover:bg-gray-700 transition-colors">
                  <span>Browse Categories</span>
                  <FiBookmark className="w-5 h-5" />
                </button>
                <button className="w-full flex items-center justify-between p-3 rounded-lg bg-gray-750 text-emerald-400 hover:bg-gray-700 transition-colors">
                  <span>Online Members</span>
                  <FiUsers className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserHome;