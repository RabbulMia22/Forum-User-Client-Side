import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import useAxiosSecure from '../../hook/useAxiosSecure';
import useAuth from '../../hook/useAuth';


function CommentsSection({ postId, postTitle, onCommentSubmitted }) {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [commentText, setCommentText] = useState('');

  const { data: comments = [], isLoading, isError } = useQuery({
    queryKey: ['comments', postId],
    queryFn: async () => {
      const res = await axiosSecure.get(`/comments/${postId}`);
      return res.data;
    },
    staleTime: 5 * 60 * 1000,
  });

  const mutation = useMutation({
    mutationFn: async (newComment) => {
      return await axiosSecure.post(`/comments/${postId}`, newComment);
    },
    onSuccess: () => {
      setCommentText('');
      queryClient.invalidateQueries(['comments', postId]);
      if (onCommentSubmitted) onCommentSubmitted();
    },
  });

  const handleSubmit = () => {
    if (!commentText.trim()) return;
    mutation.mutate({
      postId,
      postTitle,
      userEmail: user?.email,
      comment: commentText.trim(),
    });
  };

  if (isLoading) return <p>Loading comments...</p>;
  if (isError) return <p>Error loading comments.</p>;

  return (
    <div className="mt-3 space-y-3">
      <textarea
        className="textarea textarea-bordered w-full text-black"
        placeholder="Write your comment..."
        rows={3}
        value={commentText}
        onChange={(e) => setCommentText(e.target.value)}
        disabled={mutation.isLoading}
      />
      <button
        onClick={handleSubmit}
        className="btn btn-sm btn-primary"
        disabled={mutation.isLoading}
      >
        {mutation.isLoading ? 'Submitting...' : 'Submit Comment'}
      </button>

      {comments.length > 0 && (
        <div className="mt-4 border-t pt-2 space-y-2">
          {comments.map((c, index) => (
            <div key={index} className="bg-gray-800 p-2 rounded text-sm">
              <p className="font-semibold text-blue-300">{c.userEmail}</p>
              <p className="text-white">{c.comment}</p>
              <p className="text-xs text-gray-400">
                {new Date(c.createdAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CommentsSection;
