import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../../hook/useAxiosSecure';
import useAuth from '../../../hook/useAuth';
import { useNavigate } from 'react-router-dom';
import { FaRegComment, FaRegThumbsUp, FaRegThumbsDown, FaThumbsUp, FaThumbsDown } from 'react-icons/fa';
import { IoTimeOutline } from 'react-icons/io5';
import { BiUser } from 'react-icons/bi';

function HomePage() {
    const axiosSecure = useAxiosSecure();
    const { user } = useAuth();
    const navigate = useNavigate();



    const [page, setPage] = useState(1);
    const [sortByPopularity, setSortByPopularity] = useState(false);
    const [openCommentBox, setOpenCommentBox] = useState(null);
    const [commentText, setCommentText] = useState({});
    const [commentCounts, setCommentCounts] = useState({});

    // Fetch posts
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

            const posts = Array.isArray(res.data?.posts)
                ? res.data.posts
                : Array.isArray(res.data)
                    ? res.data
                    : [];

            return {
                posts,
                totalCount: res.data.totalCount || posts.length,
            };
        },
        keepPreviousData: true,
    });
    const email = user?.email || '';



    const { data: authorProfile } = useQuery({
        queryKey: ['authorProfile', email], // include email as key to refetch when it changes
        queryFn: async () => {
            if (!email) return null; // prevent calling without email
            const res = await axiosSecure.get(`/users/profile?email=${encodeURIComponent(email)}`);
            return res.data; // will be an object, not an array
        },
        staleTime: 5 * 60 * 1000,
    });
    // Fetch comment counts
    useQuery({
        queryKey: ['commentsCount'],
        queryFn: async () => {
            const res = await axiosSecure.get('/comments/count');
            setCommentCounts(res.data);
            return res.data;
        },
        staleTime: 5 * 60 * 1000,
    });

    const handleVote = async (postId, type) => {
        try {
            await axiosSecure.patch(`/posts/vote/${postId}`, { type, value: 1 });
            refetchPosts();
        } catch (error) {
            console.error('Failed to vote:', error);
        }
    };
    const {
        refetch: refetchCommentsCount
    } = useQuery({
        queryKey: ['commentsCount'],
        queryFn: async () => {
            const res = await axiosSecure.get('/comments/count');
            setCommentCounts(res.data);
            return res.data;
        },
        staleTime: 5 * 60 * 1000,
    });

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

            // ✅ Refetch posts and comment count
            refetchPosts();
            refetchCommentsCount();  // <--- This updates the comment count

        } catch (err) {
            console.error('Error submitting comment:', err);
        }
    };


    if (isLoading) return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="animate-pulse text-center">
                <div className="h-12 w-12 mx-auto rounded-full bg-purple-500 mb-4"></div>
                <p className="text-xl font-medium text-purple-200">Loading posts...</p>
            </div>
        </div>
    );

    if (isError) return (
        <div className="min-h-screen flex items-center justify-center">
            <p className="text-red-400 text-xl font-medium">Failed to load posts. Please try again.</p>
        </div>
    );

    const totalPages = Math.ceil(data.totalCount / 6);


    return (
        <div className="min-h-screen container mx-auto rounded-2xl bg-gradient-to-b from-gray-900 to-gray-800 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-300 mb-4">
                        Community Forum
                    </h1>
                    <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                        Join the conversation and share your thoughts with the community
                    </p>
                </div>

                {/* Sort Buttons */}
                <div className="flex justify-center mb-8">
                    <div className="inline-flex rounded-md shadow-sm" role="group">
                        <button
                            onClick={() => {
                                setSortByPopularity(false);
                                setPage(1);
                            }}
                            className={`px-6 py-3 text-sm font-medium rounded-l-lg transition-all ${!sortByPopularity
                                ? 'bg-purple-600 text-white'
                                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                                }`}
                        >
                            Newest Posts
                        </button>
                        <button
                            onClick={() => {
                                setSortByPopularity(true);
                                setPage(1);
                            }}
                            className={`px-6 py-3 text-sm font-medium rounded-r-lg transition-all ${sortByPopularity
                                ? 'bg-purple-600 text-white'
                                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                                }`}
                        >
                            Most Popular
                        </button>
                    </div>
                </div>

                {/* Posts Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
                    {data.posts.length === 0 && (
                        <div className="col-span-full text-center py-12">
                            <div className="text-gray-400 text-lg">
                                No posts found. Be the first to create one!
                            </div>
                        </div>
                    )}
                    {Array.isArray(data.posts) && data.posts.map(post => (
                        <div
                            key={post._id}
                            className="bg-gray-800/50 backdrop-blur-sm rounded-xl overflow-hidden border border-gray-700/50 hover:border-purple-500/30 transition-all hover:shadow-lg hover:shadow-purple-500/10"
                        >
                            <div className="p-6">
                                {/* Author Info */}
                                <div className="flex items-center gap-4 mb-4">

                                    <div className="flex-shrink-0">
                                        {authorProfile?.imageUrl ? (
                                            <img
                                                src={authorProfile.imageUrl}
                                                alt={authorProfile.name || "User"}
                                                className="h-10 w-10 rounded-full object-cover"
                                            />
                                        ) : (
                                            <div className="h-10 w-10 rounded-full bg-purple-600 flex items-center justify-center">
                                                <BiUser className="text-white text-lg" />
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium text-white truncate">
                                            {post.authorName}
                                        </p>
                                        <div className="flex items-center text-xs text-gray-400">
                                            <IoTimeOutline className="mr-1" />
                                            <span>
                                                {new Date(post.createdAt).toLocaleDateString('en-US', {
                                                    year: 'numeric',
                                                    month: 'short',
                                                    day: 'numeric',
                                                    hour: '2-digit',
                                                    minute: '2-digit'
                                                })}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Post Content */}
                                <div className="mb-5">
                                    <h3
                                        className="text-xl font-bold text-white mb-2 cursor-pointer hover:text-purple-300 transition-colors"
                                        onClick={() => navigate(`/post/${post._id}`)}
                                    >
                                        {post.title}
                                    </h3>
                                    <p className="text-gray-300 line-clamp-3">
                                        {post.description}
                                    </p>
                                </div>
                                <div className="w-[500px] h-[300px]l mx-auto p-2 bg-gray-900 rounded-lg shadow-lg">
                                    <div className="overflow-hidden rounded-lg border border-gray-800">
                                        <img
                                            src={post.authorImage}
                                            alt="Post"
                                            className="w-[500px] h-[300px] object-cover hover:scale-105 transition-transform duration-300 ease-in-out"
                                        />
                                    </div>
                                </div>
                                {/* Tags and Stats */}
                                <div className="flex flex-wrap items-center justify-between gap-3">
                                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-purple-900/50 text-purple-300">
                                        {post.tag}
                                    </span>

                                    <div className="flex items-center gap-4">
                                        <div className="flex items-center gap-1 text-gray-400 hover:text-purple-300 transition-colors cursor-pointer">
                                            <FaRegComment className="text-sm" />
                                            <button className="text-xs font-medium cursor-pointer"
                                                onClick={() => navigate(`/comment/${post._id}`)}
                                            >
                                                Comments: {commentCounts[post._id.toString()] || 0}
                                            </button>
                                        </div>

                                        <button
                                            onClick={() => handleVote(post._id, 'upVote')}
                                            className="flex items-center gap-1 text-gray-400 hover:text-green-400 transition-colors"
                                        >
                                            {post.upVote > 0 ? (
                                                <FaThumbsUp className="text-green-400" />
                                            ) : (
                                                <FaRegThumbsUp />
                                            )}
                                            <span className="text-xs font-medium">
                                                {post.upVote}
                                            </span>
                                        </button>

                                        <button
                                            onClick={() => handleVote(post._id, 'downVote')}
                                            className="flex items-center gap-1 text-gray-400 hover:text-red-400 transition-colors"
                                        >
                                            {post.downVote > 0 ? (
                                                <FaThumbsDown className="text-red-400" />
                                            ) : (
                                                <FaRegThumbsDown />
                                            )}
                                            <span className="text-xs font-medium">
                                                {post.downVote}
                                            </span>
                                        </button>
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="mt-6 flex gap-3">
                                    <button
                                        onClick={() =>
                                            setOpenCommentBox(prev => (prev === post._id ? null : post._id))
                                        }
                                        className="flex-1 py-2 px-4 rounded-lg bg-gray-700 hover:bg-gray-600 text-sm font-medium text-white transition-colors flex items-center justify-center gap-2"
                                    >
                                        <FaRegComment />
                                        {openCommentBox === post._id ? 'Cancel' : 'Comment'}
                                    </button>
                                    <button
                                        onClick={() => navigate(`/post/${post._id}`)}
                                        className="flex-1 py-2 px-4 rounded-lg bg-purple-600 hover:bg-purple-500 text-sm font-medium text-white transition-colors"
                                    >
                                        View Details
                                    </button>
                                </div>

                                {/* Comment Input */}
                                {openCommentBox === post._id && (
                                    <div className="mt-4 space-y-3">
                                        <textarea
                                            className="w-full px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 text-white placeholder-gray-400 transition-all"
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
                                                handleCommentSubmit(
                                                    post._id,
                                                    post.title,
                                                    commentText[post._id]
                                                )
                                            }
                                            className="w-full py-2 px-4 rounded-lg bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-500 hover:to-pink-400 text-white font-medium transition-all"
                                        >
                                            Post Comment
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Pagination */}
                {!sortByPopularity && totalPages > 1 && (
                    <div className="flex justify-center">
                        <nav className="inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                            <button
                                className="relative inline-flex items-center px-4 py-2 rounded-l-md border border-gray-700 bg-gray-800 text-sm font-medium text-gray-300 hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                onClick={() => setPage(p => Math.max(p - 1, 1))}
                                disabled={page === 1}
                            >
                                Previous
                            </button>
                            <span className="relative inline-flex items-center px-4 py-2 border border-gray-700 bg-gray-800 text-sm font-medium text-purple-400">
                                Page {page} of {totalPages}
                            </span>
                            <button
                                className="relative inline-flex items-center px-4 py-2 rounded-r-md border border-gray-700 bg-gray-800 text-sm font-medium text-gray-300 hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                onClick={() => setPage(p => (p < totalPages ? p + 1 : p))}
                                disabled={page === totalPages}
                            >
                                Next
                            </button>
                        </nav>
                    </div>
                )}
            </div>
        </div>
    );
}

export default HomePage;