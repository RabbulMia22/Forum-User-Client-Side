import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../../hook/useAxiosSecure';
import useAuth from '../../../hook/useAuth';
import { useNavigate } from 'react-router-dom';

function HomePage() {
    const axiosSecure = useAxiosSecure();

    const [page, setPage] = useState(1);
    const [sortByPopularity, setSortByPopularity] = useState(false);
    const [openCommentBox, setOpenCommentBox] = useState(null);
    const [commentText, setCommentText] = useState({});
    const [commentCounts, setCommentCounts] = useState({});
    const [postComments, setPostComments] = useState({});
    const { user } = useAuth();
    const navigate = useNavigate();

    // Fetch posts (paginated or popular)
    const {
        data = { posts: [], totalCount: 0 },
        isLoading,
        isError,
        refetch: refetchPosts,
    } = useQuery({
        queryKey: ['posts', page, sortByPopularity],
        queryFn: async () => {
            const url = sortByPopularity ? '/posts/popular' : `/posts?page=${page}`;
            const res = await axiosSecure.get(url);
            return sortByPopularity
                ? { posts: res.data, totalCount: res.data.length }
                : res.data;
        },
        keepPreviousData: true,
    });

    // Fetch comment counts grouped by postId
    const { refetch: refetchCommentCounts } = useQuery({
        queryKey: ['commentsCount'],
        queryFn: async () => {
            const res = await axiosSecure.get('/comments/count');
            console.log('Comment counts:', res.data); // Debugging line

            setCommentCounts(res.data);
            return res.data;
        },
        staleTime: 5 * 60 * 1000,
    });

    const handleVote = async (postId, type, value = 1) => {
        try {
            await axiosSecure.patch(`/posts/vote/${postId}`, { type, value });
            refetchPosts();
        } catch (error) {
            console.error('Failed to vote:', error);
        }
    };
    const handleCommentSubmit = async (postId, postTitle, comment) => {
        if (!comment) return;

        try {
            await axiosSecure.post(`/comments/${postId}`, {
                postId,
                postTitle,
                userEmail: user.email,
                name: user.displayName,
                comment,
            });

            setCommentText(prev => ({ ...prev, [postId]: '' }));
            setOpenCommentBox(null);
            refetchCommentCounts(); // Refresh count from DB
        } catch (err) {
            console.error('Error submitting comment:', err);
        }
    };

    if (isLoading)
        return <p className="text-white text-center mt-10">Loading posts...</p>;
    if (isError)
        return <p className="text-red-500 text-center mt-10">Failed to load posts.</p>;

    const totalPages = Math.ceil(data.totalCount / 5);

    return (
        <div className="max-w-6xl mx-auto p-6 text-white">
            <h1 className="text-4xl font-bold mb-6 text-center">Forum Posts</h1>

            {/* Sort Buttons */}
            <div className="mb-4 flex justify-center gap-4">
                <button
                    onClick={() => {
                        setSortByPopularity(false);
                        setPage(1);
                        refetchPosts();
                    }}
                    className={`btn ${!sortByPopularity ? 'btn-primary' : 'btn-outline'}`}
                >
                    Newest
                </button>
                <button
                    onClick={() => {
                        setSortByPopularity(true);
                        setPage(1);
                        refetchPosts();
                    }}
                    className={`btn ${sortByPopularity ? 'btn-primary' : 'btn-outline'}`}
                >
                    Sort by Popularity
                </button>
            </div>

            {/* Posts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {data.posts.map(post => (
                    <div key={post._id} className="bg-base-200 p-5 rounded-lg shadow">
                        <div className="flex items-center gap-3 mb-3">
                            <img
                                src={post.authorImage}
                                alt={post.authorName}
                                className="w-12 h-12 rounded-full object-cover"
                            />
                            <div>
                                <p className="font-semibold">{post.authorName}</p>
                                <p className="text-sm opacity-70">
                                    {new Date(post.createdAt).toLocaleString()}
                                </p>
                            </div>
                        </div>

                        <h3 className="text-xl font-bold mb-2">{post.title}</h3>
                        <p className="mb-2">{post.description}</p>

                        <div className="flex justify-between items-center text-sm mt-3">
                            <span className="badge badge-info">{post.tag}</span>

                            <div className="flex items-center gap-3">
                                <span className="text-sm font-medium">
                                    Comments: {commentCounts[post._id] || 0}
                                </span>


                                <button
                                    onClick={() => handleVote(post._id, 'upVote', 1)}
                                    className="btn btn-xs btn-success"
                                >
                                    👍 {post.upVote}
                                </button>

                                <button
                                    onClick={() => handleVote(post._id, 'downVote', 1)}
                                    className="btn btn-xs btn-error"
                                >
                                    👎 {post.downVote}
                                </button>

                            </div>
                        </div>

                        {/* Comment Button + Box */}

                        <div className="mt-4">
                            <button
                                onClick={() =>
                                    setOpenCommentBox(prev => (prev === post._id ? null : post._id))
                                }
                                className="btn btn-sm btn-outline"
                            >
                                {openCommentBox === post._id ? 'Cancel' : 'Comment'}
                            </button>
                            <button
                                onClick={() => navigate(`/post/${post._id}`)}
                                className="btn btn-sm btn-info"
                            >
                                Details
                            </button>

                            {openCommentBox === post._id && (
                                <div className="mt-3 space-y-2">
                                    <textarea
                                        className="textarea textarea-bordered w-full text-black"
                                        placeholder="Write your comment..."
                                        rows={3}
                                        value={commentText[post._id] || ''}
                                        onChange={e =>
                                            setCommentText(prev => ({
                                                ...prev,
                                                [post._id]: e.target.value,
                                            }))
                                        }
                                    />
                                    <button
                                        onClick={() =>
                                            handleCommentSubmit(post._id, post.title, commentText[post._id])
                                        }
                                        className="btn btn-sm btn-primary"
                                    >
                                        Submit Comment
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Pagination */}
            {!sortByPopularity && (
                <div className="flex justify-center gap-2 mt-8">
                    <button
                        className="btn btn-outline"
                        onClick={() => setPage(old => Math.max(old - 1, 1))}
                        disabled={page === 1}
                    >
                        Previous
                    </button>
                    <span className="btn btn-disabled cursor-default">
                        Page {page} of {totalPages}
                    </span>
                    <button
                        className="btn btn-outline"
                        onClick={() => setPage(old => (old < totalPages ? old + 1 : old))}
                        disabled={page === totalPages}
                    >
                        Next
                    </button>
                </div>
            )}
        </div>
    );
}

export default HomePage;
