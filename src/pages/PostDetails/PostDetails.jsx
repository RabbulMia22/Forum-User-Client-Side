import React from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../hook/useAxiosSecure';
import useAuth from '../../hook/useAuth';
import { FaFacebookMessenger } from "react-icons/fa";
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

    // Fetch the specific post
    const { data: post = {}, isLoading, isError, refetch } = useQuery({
        queryKey: ['post', id],
        queryFn: async () => {
            const res = await axiosSecure.get(`/users/posts`);
            return res.data.find((p) => p._id === id);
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

    if (isLoading) return <p className="text-white text-center mt-10">Loading post...</p>;
    if (isError || !post) return <p className="text-red-500 text-center mt-10">Post not found</p>;

    return (
        <div className="max-w-3xl mx-auto p-6 text-white">
            <div className="bg-base-200 p-6 rounded-lg shadow-lg">
                {/* Author Info */}
                <div className="flex items-center gap-4 mb-4">
                    <img src={post.authorImage} alt={post.authorName} className="w-14 h-14 rounded-full object-cover" />
                    <div>
                        <h2 className="text-xl font-semibold">{post.authorName}</h2>
                        <p className="text-sm opacity-70">{new Date(post.createdAt).toLocaleString()}</p>
                    </div>
                </div>

                {/* Post Content */}
                <h1 className="text-3xl font-bold mb-3">{post.title}</h1>
                <p className="mb-4">{post.description}</p>
                <span className="badge badge-info">{post.tag}</span>

                {/* Vote + Share */}
                <div className="flex items-center gap-4 mt-6">
                    <button onClick={() => handleVote('upVote')} className="btn btn-sm btn-success">
                        👍 {post.upVote}
                    </button>
                    <button onClick={() => handleVote('downVote')} className="btn btn-sm btn-error">
                        👎 {post.downVote}
                    </button>
                    <div className="mt-4 flex gap-3 items-center">
                        <span className="text-sm font-semibold">Share:</span>

                        <FacebookShareButton url={shareUrl}>
                            <FacebookIcon size={32} round />
                        </FacebookShareButton>

                        <WhatsappShareButton url={shareUrl}>
                            <WhatsappIcon size={32} round />
                        </WhatsappShareButton>

                        <TwitterShareButton url={shareUrl}>
                            <TwitterIcon size={32} round />
                        </TwitterShareButton>

                        <EmailShareButton url={shareUrl}>
                            <EmailIcon size={32} round />
                        </EmailShareButton>
                        <FacebookMessengerShareButton url={shareUrl}>
                            <FaFacebookMessenger  size={32} round  className='text-blue-600'/>
                        </FacebookMessengerShareButton>
                    </div>
                </div>

                {/* Comment Section */}
                <div className="mt-10">
                    <h3 className="text-2xl font-semibold mb-4">Comments</h3>
                    {user ? (
                        <CommentsSection
                            postId={post._id}
                            postTitle={post.title}
                            onCommentSubmitted={refetch}
                        />
                    ) : (
                        <p className="text-yellow-300">Please log in to comment or vote.</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default PostDetails;
