import React from 'react';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../../hook/useAxiosSecure';
import useAuth from '../../../hook/useAuth';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';
import { FaTrash, FaComment, FaArrowUp, FaArrowDown, FaRegClock } from 'react-icons/fa';
import { RiPencilFill } from 'react-icons/ri';

function MyPosts() {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();

  // Fetch user posts
  const { data: posts = [], isLoading, refetch } = useQuery({
    queryKey: ['myPosts', user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/posts/user?email=${user.email}`);
      return res.data;
    },
    enabled: !!user?.email,
  });

  const handleDelete = async (postId) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to recover this post!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!',
      background: '#1f2937',
      color: '#fff'
    });

    if (result.isConfirmed) {
      try {
        await axiosSecure.delete(`/posts/${postId}`);
        Swal.fire({
          title: 'Deleted!',
          text: 'Your post has been deleted.',
          icon: 'success',
          background: '#1f2937',
          color: '#fff'
        });
        refetch();
      } catch (error) {
        console.error(error);
        Swal.fire({
          title: 'Error',
          text: 'Failed to delete the post.',
          icon: 'error',
          background: '#1f2937',
          color: '#fff'
        });
      }
    }
  };

  if (isLoading) return (
    <div className="flex justify-center items-center h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 min-h-screen bg-gray-900">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-white">
          <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
            My Posts
          </span>
        </h2>
        <button 
          onClick={() => navigate('/create-post')}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all shadow-lg"
        >
          <RiPencilFill />
          Create New Post
        </button>
      </div>

      {posts.length === 0 ? (
        <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-8 text-center backdrop-blur-sm">
          <div className="mx-auto w-20 h-20 bg-gray-700 rounded-full flex items-center justify-center mb-4">
            <svg className="w-10 h-10 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
            </svg>
          </div>
          <h3 className="text-xl font-medium text-white mb-2">No posts yet</h3>
          <p className="text-gray-400 max-w-md mx-auto mb-6">
            You haven't created any posts yet. Share your thoughts with the community!
          </p>
          <button 
            onClick={() => navigate('/create-post')}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all shadow-md"
          >
            Create Your First Post
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {Array.isArray(posts) && posts.map((post) => (
            <div key={post._id} className="bg-gray-800/70 hover:bg-gray-800/90 border border-gray-700 rounded-xl p-5 transition-all duration-300 shadow-lg hover:shadow-xl backdrop-blur-sm">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                  <h3 
                    className="text-xl font-bold text-white hover:text-blue-400 cursor-pointer transition-colors mb-2"
                    onClick={() => navigate(`/post/${post._id}`)}
                  >
                    {post.title}
                  </h3>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <div className="flex items-center gap-1">
                      <FaRegClock className="text-blue-400" />
                      <span>
                        {new Date(post.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1 text-green-400">
                        <FaArrowUp /> {post.upVote || 0}
                      </span>
                      <span className="flex items-center gap-1 text-red-400">
                        <FaArrowDown /> {post.downVote || 0}
                      </span>
                      <span className="text-white">
                        Net: {(post.upVote || 0) - (post.downVote || 0)}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => navigate(`/post/${post._id}`)}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all"
                  >
                    <FaComment />
                    <span className="hidden sm:inline">Comments</span>
                  </button>
                  <button
                    onClick={() => handleDelete(post._id)}
                    className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-all"
                  >
                    <FaTrash />
                    <span className="hidden sm:inline">Delete</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyPosts;