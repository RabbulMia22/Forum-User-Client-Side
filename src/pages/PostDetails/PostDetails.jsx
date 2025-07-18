import React from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../hook/useAxiosSecure';
import useAuth from '../../hook/useAuth';
import { FaFacebookMessenger, FaThumbsUp, FaThumbsDown } from "react-icons/fa";
import { BsShareFill } from "react-icons/bs";
import {
    FacebookShareButton,
    WhatsappShareButton,
    TwitterShareButton,
    EmailShareButton,
    FacebookIcon,
    WhatsappIcon,
    TwitterIcon,
    EmailIcon,
    FacebookMessengerShareButton,
} from 'react-share';
import CommentsSection from '../../components/CommentsSection/CommentsSection';

function PostDetails() {
    const { id } = useParams();
    const axiosSecure = useAxiosSecure();
    const { user } = useAuth();
    const shareUrl = `${window.location.origin}/post/${id}`;

    const { data: post = {}, isLoading, isError, refetch } = useQuery({
        queryKey: ['post', id],
        queryFn: async () => {
            const res = await axiosSecure.get(`/posts/${id}`);  
            return res.data;
        },
    });

    const handleVote = async (type) => {
        try {
            await axiosSecure.patch(`/posts/vote/${id}`, { type, value: 1 });
            refetch();
        } catch (err) {
            console.error('Voting error:', err);
        }
    };

    if (isLoading) return (
        <div className="flex justify-center items-center min-h-screen">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
    );
    
    if (isError || !post) return (
        <div className="flex justify-center items-center min-h-screen">
            <p className="text-red-500 text-xl font-medium">Post not found or error loading content</p>
        </div>
    );

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            {/* Post Card */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl shadow-2xl overflow-hidden border border-gray-700">
                {/* Author Header */}
                <div className="p-6 border-b border-gray-700">
                    <div className="flex items-center space-x-4">
                        <img 
                            src={post.authorImage} 
                            alt={post.authorName} 
                            className="w-12 h-12 rounded-full object-cover border-2 border-blue-500" 
                        />
                        <div>
                            <h2 className="text-xl font-bold text-white">{post.authorName}</h2>
                            <p className="text-sm text-gray-400">
                                {new Date(post.createdAt).toLocaleDateString('en-US', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric',
                                    hour: '2-digit',
                                    minute: '2-digit'
                                })}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Post Content */}
                <div className="p-6">
                    <div className="mb-6">
                        <h1 className="text-3xl font-bold text-white mb-4">{post.title}</h1>
                        <p className="text-gray-300 text-lg leading-relaxed">{post.description}</p>
                        <div className="mt-4">
                            <span className="inline-block bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                                #{post.tag}
                            </span>
                        </div>
                    </div>

                    {/* Voting Section */}
                    <div className="flex items-center justify-between mb-6 p-4 bg-gray-800 rounded-lg">
                        <div className="flex space-x-4">
                            <button 
                                onClick={() => handleVote('upVote')} 
                                className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
                            >
                                <FaThumbsUp className="text-lg" />
                                <span>{post.upVote}</span>
                            </button>
                            <button 
                                onClick={() => handleVote('downVote')} 
                                className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors"
                            >
                                <FaThumbsDown className="text-lg" />
                                <span>{post.downVote}</span>
                            </button>
                        </div>
                    </div>

                    {/* Share Section */}
                    <div className="mb-8">
                        <div className="flex items-center mb-4">
                            <BsShareFill className="text-blue-400 mr-2" />
                            <h3 className="text-lg font-semibold text-gray-300">Share this post</h3>
                        </div>
                        <div className="flex space-x-3">
                            <FacebookShareButton url={shareUrl}>
                                <FacebookIcon size={36} round className="hover:opacity-80 transition-opacity" />
                            </FacebookShareButton>

                            <WhatsappShareButton url={shareUrl}>
                                <WhatsappIcon size={36} round className="hover:opacity-80 transition-opacity" />
                            </WhatsappShareButton>

                            <TwitterShareButton url={shareUrl}>
                                <TwitterIcon size={36} round className="hover:opacity-80 transition-opacity" />
                            </TwitterShareButton>

                            <EmailShareButton url={shareUrl}>
                                <EmailIcon size={36} round className="hover:opacity-80 transition-opacity" />
                            </EmailShareButton>

                            <FacebookMessengerShareButton url={shareUrl}>
                                <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center hover:opacity-80 transition-opacity">
                                    <FaFacebookMessenger className="text-white text-lg" />
                                </div>
                            </FacebookMessengerShareButton>
                        </div>
                    </div>

                    {/* Comments Section */}
                    <div className="mt-8 pt-6 border-t border-gray-700">
                        <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                            <span className="bg-blue-600 w-2 h-6 mr-2 rounded-full"></span>
                            Comments
                        </h3>
                        {user ? (
                            <CommentsSection
                                postId={post._id}
                                postTitle={post.title}
                                onCommentSubmitted={refetch}
                            />
                        ) : (
                            <div className="bg-yellow-900/30 border border-yellow-700 rounded-lg p-4 text-center">
                                <p className="text-yellow-300">Please log in to comment or vote.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default PostDetails;