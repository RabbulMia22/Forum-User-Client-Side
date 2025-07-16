import React from "react";
import { useQuery } from "@tanstack/react-query";
import { FaMedal } from "react-icons/fa";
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
      // If 404 (user not found), return default profile object
      if (err.response && err.response.status === 404) {
        return {
          displayName: user.displayName,
          email: user.email,
          badge: "Bronze Badge",
          membership: false,
        };
      }
      // For other errors, rethrow
      throw err;
    }
  },
  enabled: !!user?.email,
});


  const badge = profile.badge || "Bronze Badge";

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Profile Section */}
      <div className="bg-white shadow rounded-lg p-6 flex flex-col items-center text-center">
        <img
          src={user?.photoURL || "https://i.ibb.co/tzY7yrj/default-avatar.png"}
          alt="User"
          className="w-24 h-24 rounded-full mb-4 object-cover"
        />
        <h2 className="text-2xl font-semibold">{user?.displayName}</h2>
        <p className="text-gray-600">{user?.email}</p>

        {/* Badge */}
        <div className="mt-4 flex items-center gap-2">
          <FaMedal
  className={`text-2xl ${
    badge === "Gold Badge" ? "text-yellow-500" : "text-amber-700"
  }`}
/>
<span
  className={`text-sm font-medium ${
    badge === "Gold Badge" ? "text-yellow-600" : "text-amber-800"
  }`}
>
  {badge}
</span>
        </div>
      </div>

      {/* Recent Posts */}
      <div className="mt-10">
        <h3 className="text-xl font-semibold mb-4">My Recent Posts</h3>
        {posts.length === 0 ? (
          <p className="text-gray-500">You haven’t posted anything yet.</p>
        ) : (
          <div className="grid gap-4">
            {posts.map((post) => (
              <div
                key={post._id}
                className="bg-white p-4 rounded shadow hover:shadow-md transition"
              >
                <h4 className="text-lg font-bold">{post.title}</h4>
                <p className="text-sm text-gray-600 line-clamp-2">
                  {post.description}
                </p>
                <div className="mt-2 flex items-center justify-between text-sm text-gray-500">
                  <span>Tag: {post.tag}</span>
                  <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyProfile;
