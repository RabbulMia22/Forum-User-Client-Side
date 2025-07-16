import React from 'react';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../../hook/useAxiosSecure';
import useAuth from '../../../hook/useAuth';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';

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
      confirmButtonText: 'Yes, delete it!',
    });

    if (result.isConfirmed) {
      try {
        await axiosSecure.delete(`/posts/${postId}`);
        Swal.fire('Deleted!', 'Your post has been deleted.', 'success');
        refetch();
      } catch (error) {
        console.error(error);
        Swal.fire('Error', 'Failed to delete the post.', 'error');
      }
    }
  };

  if (isLoading) return <p className="text-center text-white mt-10">Loading your posts...</p>;

  return (
    <div className="max-w-5xl mx-auto p-4 mt-10 text-white">
      <h2 className="text-3xl font-bold mb-6">My Posts</h2>

      {posts.length === 0 ? (
        <p>You have not posted anything yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table w-full table-zebra bg-base-200 rounded-lg">
            <thead>
              <tr className="text-yellow-400">
                <th>Title</th>
                <th>Votes</th>
                <th>Comment</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post._id}>
                  <td className="font-semibold">{post.title}</td>
                  <td>{(post.upVote || 0) - (post.downVote || 0)}</td>
                  <td>
                    <button
                      onClick={() => navigate(`/post/${post._id}`)}
                      className="btn btn-sm btn-info text-white"
                    >
                      Comment
                    </button>
                  </td>
                  <td>
                    <button
                      onClick={() => handleDelete(post._id)}
                      className="btn btn-sm btn-error text-white"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default MyPosts;
