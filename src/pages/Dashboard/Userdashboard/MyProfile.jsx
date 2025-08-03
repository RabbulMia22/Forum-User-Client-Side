import React from "react";
import { useQuery } from "@tanstack/react-query";
import { FaMedal, FaUserCircle, FaRegCalendarAlt, FaHashtag } from "react-icons/fa";
import { RiMedalFill } from "react-icons/ri";
import useAxiosSecure from '../../../hook/useAxiosSecure';
import useAuth from '../../../hook/useAuth';

const MyProfile = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  // Fetch user posts (limit 3 recent)
  const { data: posts = [] } = useQuery({
    queryKey: ["userPosts", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/posts/user?email=${user.email}&limit=3`);
      return res.data;
    },
    enabled: !!user?.email,
  });

  // Determine badge
  const { data: profile = {} } = useQuery({
    queryKey: ["userBadge", user?.email],
    queryFn: async () => {
      try {
        const res = await axiosSecure.get(`/users/profile?email=${user.email}`);
        return res.data;
      } catch (err) {
        if (err.response && err.response.status === 404) {
          return {
            displayName: user.displayName,
            email: user.email,
           
            membership: false,
          };
        }
        throw err;
      }
    },
    enabled: !!user?.email,
  });

  const badge = profile.badge || "Bronze Badge";
  const badgeColor = badge === "Gold Badge" ? "text-yellow-400" : 
                    badge === "Silver Badge" ? "text-gray-300" : "text-amber-500";

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 bg-gray-900 min-h-screen">
      {/* Profile Section */}
      <div className="bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-700 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/10 opacity-30"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
          <div className="relative group">
            {user?.photoURL ? (
              <img
                src={user.photoURL}
                alt="User"
                className="w-28 h-28 rounded-full object-cover border-4 border-gray-700 shadow-xl group-hover:border-blue-500 transition-all duration-300"
              />
            ) : (
              <div className="w-28 h-28 rounded-full bg-gray-700 flex items-center justify-center border-4 border-gray-700 shadow-xl group-hover:border-blue-500 transition-all duration-300">
                <FaUserCircle className="text-6xl text-gray-500" />
              </div>
            )}
            <div className="absolute -bottom-3 -right-3 bg-gray-900 rounded-full p-1 shadow-lg border border-gray-700 transform group-hover:scale-110 transition-transform">
              <RiMedalFill className={`text-4xl ${badgeColor} drop-shadow-md`} />
            </div>
          </div>
          
          <div className="text-center md:text-left space-y-2">
            <h2 className="text-3xl font-bold text-white">{user?.displayName}</h2>
            <p className="text-gray-400">{user?.email}</p>
            <div className={`inline-flex items-center px-4 py-1.5 rounded-full text-sm font-semibold bg-gray-700/50 backdrop-blur-sm border ${badge === "Gold Badge" ? "border-yellow-500/30" : badge === "Silver Badge" ? "border-gray-400/30" : "border-amber-600/30"} shadow-sm`}>
              <span className={`mr-1 ${badgeColor}`}>
                {badge}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Posts */}
      <div className="mt-12">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-white flex items-center">
            <span className="w-1 h-6 bg-blue-500 mr-3 rounded-full"></span>
            My Recent Posts
          </h3>
          {posts.length > 0 && (
            <span className="text-sm text-gray-400">
              Showing {posts.length} latest posts
            </span>
          )}
        </div>
        
        {posts.length === 0 ? (
          <div className="bg-gray-800/70 rounded-2xl p-8 text-center shadow-lg border border-gray-700 backdrop-blur-sm">
            <div className="mx-auto w-20 h-20 bg-gray-700 rounded-full flex items-center justify-center mb-5">
              <svg className="w-10 h-10 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
            </div>
            <h4 className="text-xl font-medium text-white mb-3">No posts yet</h4>
            <p className="text-gray-400 max-w-md mx-auto">
              Your voice matters! Create your first post and join the conversation.
            </p>
            <button className="mt-5 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors shadow-md">
              Create Post
            </button>
          </div>
        ) : (
          <div className="grid gap-5">
            {Array.isArray(posts) && posts.map((post) => (
              <div
                key={post._id}
                className="bg-gray-800/70 hover:bg-gray-800/90 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-700 backdrop-blur-sm group"
              >
                <h4 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors mb-3">{post.title}</h4>
                <p className="text-gray-300 line-clamp-2 mb-5">
                  {post.description}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
                  <div className="flex items-center text-gray-400">
                    <FaHashtag className={`mr-2 ${badgeColor}`} />
                    <span className="bg-gray-700 px-3 py-1 rounded-full text-xs font-medium">{post.tag}</span>
                  </div>
                  <div className="flex items-center text-gray-400">
                    <FaRegCalendarAlt className="mr-2 text-blue-400" />
                    <span>{new Date(post.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Decorative Elements */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10">
        <div className="absolute top-20 right-20 w-40 h-40 bg-blue-900/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-60 h-60 bg-purple-900/20 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default MyProfile;