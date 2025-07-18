import React, { useState, useEffect } from 'react';
import { FaSearch, FaHeart, FaRegHeart, FaThumbsUp, FaThumbsDown } from 'react-icons/fa';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../../hook/useAxiosSecure';

const fetchPostsByTag = async (axiosSecure, tag) => {
  const res = await axiosSecure.get(`/posts/search?tag=${tag}`);
  return res.data;
};

const Banner = () => {
  const [searchTag, setSearchTag] = useState('');
  const [submittedTag, setSubmittedTag] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const axiosSecure = useAxiosSecure();

  const {
    data: results = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['postsByTag', submittedTag],
    queryFn: () => fetchPostsByTag(axiosSecure, submittedTag),
    enabled: false,
  });

  const handleSearch = () => {
    if (!searchTag.trim()) return;
    setSubmittedTag(searchTag.trim());
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleSearch();
  };

  useEffect(() => {
    if (submittedTag) {
      refetch();
    }
  }, [submittedTag, refetch]);

  return (
    <section className="relative container mx-auto bg-gradient-to-br from-indigo-900 via-gray-800 to-cyan-900 text-white py-20 px-4 rounded-2xl overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-purple-500 rounded-full filter blur-3xl"></div>
        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-indigo-500 rounded-full filter blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
            Discover ForumX
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto">
            Find engaging discussions by searching with tags
          </p>
        </div>

        {/* Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 max-w-3xl mx-auto mb-20">
          <div className={`relative w-full transition-all duration-300 ${isFocused ? 'ring-2 ring-cyan-400' : ''} rounded-full overflow-hidden `}>
            <input
              type="text"
              value={searchTag}
              onChange={(e) => setSearchTag(e.target.value)}
              onKeyPress={handleKeyPress}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="Try 'react', 'mongodb', 'design'..."
              className="w-full px-6 py-4 bg-gray-800/70 backdrop-blur-sm text-white placeholder-gray-400 focus:outline-none pr-14"
            />
            <button 
              onClick={handleSearch}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-cyan-500 to-blue-500 p-3 rounded-full hover:scale-110 transition-transform duration-200"
            >
              <FaSearch className="text-white" />
            </button>
          </div>
        </div>

        {/* Results Section */}
        <div className="mt-8">
          {isLoading && (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mb-4"></div>
              <p className="text-gray-300 text-lg">Discovering posts...</p>
            </div>
          )}

          {isError && (
            <div className="text-center py-12 bg-red-900/30 rounded-xl">
              <p className="text-red-300 text-lg">⚠️ {error?.message || 'Search failed'}</p>
              <button 
                onClick={() => setSubmittedTag('')}
                className="mt-4 px-6 py-2 bg-gray-800 hover:bg-gray-700 rounded-full text-white transition-colors duration-200"
              >
                Try Again
              </button>
            </div>
          )}

          {!isLoading && submittedTag && results.length === 0 && (
            <div className="text-center py-16 bg-gray-800/30 rounded-xl">
              <div className="inline-block p-6 bg-gray-800/50 rounded-full mb-6">
                <FaSearch className="text-4xl text-gray-400" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-300 mb-2">
                No posts found for <span className="text-cyan-400">#{submittedTag}</span>
              </h3>
              <p className="text-gray-400 max-w-md mx-auto mb-6">
                Try a different tag or check back later for new content
              </p>
              <button
                onClick={() => setSearchTag('')}
                className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full hover:opacity-90 transition-opacity duration-200"
              >
                Clear Search
              </button>
            </div>
          )}

          {results.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-center mb-8">
                Results for <span className="text-cyan-400">#{submittedTag}</span>
              </h2>
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {results.map((post) => (
                  <div 
                    key={post._id} 
                    className="group bg-gray-800/50 hover:bg-gray-800/80 backdrop-blur-sm rounded-xl overflow-hidden border border-gray-700 hover:border-cyan-400/30 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-cyan-500/10"
                  >
                    <div className="p-6">
                      {/* Author Info */}
                      <div className="flex items-center gap-4 mb-5">
                        <img
                          src={post.authorImage || 'https://via.placeholder.com/150'}
                          alt={post.authorName}
                          className="w-12 h-12 rounded-full object-cover border-2 border-gray-700 group-hover:border-cyan-400 transition-colors duration-300"
                        />
                        <div>
                          <h3 className="font-semibold text-white">{post.authorName}</h3>
                          <p className="text-xs text-gray-400">{post.authorEmail}</p>
                        </div>
                      </div>

                      {/* Post Content */}
                      <div className="mb-6">
                        <h2 className="text-xl font-bold mb-3 text-white group-hover:text-cyan-400 transition-colors duration-300 line-clamp-2">
                          {post.title}
                        </h2>
                        <p className="text-gray-400 line-clamp-3">
                          {post.description?.slice(0, 120)}...
                        </p>
                      </div>

                      {/* Tags and Reactions */}
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="px-3 py-1 bg-gray-700/50 text-cyan-400 text-sm rounded-full">
                          #{post.tag}
                        </span>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1 text-gray-400 hover:text-green-400 transition-colors">
                            <FaThumbsUp className="text-sm" />
                            <span className="text-xs">{post.upVote || 0}</span>
                          </div>
                          <div className="flex items-center gap-1 text-gray-400 hover:text-red-400 transition-colors">
                            <FaThumbsDown className="text-sm" />
                            <span className="text-xs">{post.downVote || 0}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Banner;