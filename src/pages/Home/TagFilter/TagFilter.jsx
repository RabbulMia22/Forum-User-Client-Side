import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../../hook/useAxiosSecure';
import { RxCross2 } from "react-icons/rx";
import useAuth from '../../../hook/useAuth';
import { Link } from 'react-router-dom';



const TagFilter = () => {
  const {user} = useAuth();
  const axiosSecure = useAxiosSecure();
  const [selectedTag, setSelectedTag] = useState(null);

 
  const { data } = useQuery({
  queryKey: ['availableTags'],
  queryFn: async () => {
    const res = await axiosSecure.get(`/tags`);
    console.log('Raw /tags response:', res.data);
    const tags = res.data?.tags ?? res.data ?? [];
    return Array.isArray(tags) ? tags : [];
  },
});

  const availableTags = Array.isArray(data) ? data : [];
  console.log('Available Tags:', availableTags);


   const { data: posts = [], refetch, isLoading } = useQuery({
    queryKey: ['tagPosts', selectedTag],
    enabled: !!selectedTag,
    queryFn: async () => {
      const res = await axiosSecure.get(`/posts/search?tag=${selectedTag.name}`);
      return res.data;
    },
  });
  
  const handleTagClick = (tag) => {
    setSelectedTag(tag);
    refetch();
  };

  const handleClearTag = () => {
    setSelectedTag(null);
  };

  return (
    <div className="mx-w-xl container mx-auto  my-12 px-4 sm:px-6 lg:px-8">
      <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-3xl shadow-2xl overflow-hidden p-8">
        {/* Header Section */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 mb-4">
            Explore Content by Tags
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Discover curated posts filtered by your interests. Click a tag to explore related content.
          </p>
        </div>
        
        {/* Tags Cloud */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {Array.isArray(availableTags) && availableTags.map((tag) => (
            <button
              key={tag._id}
              onClick={() => handleTagClick(tag)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-500 transform hover:scale-105 ${
                selectedTag?.name === tag.name
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-xl shadow-blue-500/30'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700 hover:border-cyan-400/50'
              }`}
            >
              <span className="relative z-10">#{tag.name}</span>
            </button>
          ))}
        </div>

        {/* Results Section */}
        {selectedTag && (
          <div className="mt-8 animate-fadeIn">
            <div className="flex flex-col items-center mb-10">
              <h3 className="text-2xl font-bold text-gray-300 mb-2">
                Posts tagged with
              </h3>
              <div className="relative">
                <span className="px-6 py-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-full text-lg font-bold z-10 relative flex items-center gap-2">
                  #{selectedTag.name}
                  <RxCross2
                    className="text-white hover:text-red-300 text-xl cursor-pointer"
                    onClick={handleClearTag}
                    title="Clear tag filter"
                  />
                </span>
                <span className="absolute -inset-1 bg-blue-500/30 blur-md rounded-full z-0"></span>
              </div>
            </div>
            
            {/* Loading State */}
            {isLoading && (
              <div className="flex flex-col items-center justify-center py-20">
                <div className="relative w-24 h-24 mb-6">
                  <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-cyan-400 border-r-blue-500 animate-spin"></div>
                  <div className="absolute inset-2 rounded-full border-4 border-transparent border-b-purple-500 border-l-blue-400 animate-spin animation-delay-200"></div>
                </div>
                <p className="text-gray-400 text-lg">Discovering amazing content...</p>
              </div>
            )}

            {/* Empty State */}
            {!isLoading && posts.length === 0 && (
              <div className="text-center py-16">
                <div className="inline-block bg-gradient-to-r from-blue-600/10 to-cyan-500/10 p-8 rounded-2xl mb-6">
                  <svg className="w-20 h-20 mx-auto text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
                <h4 className="text-xl font-semibold text-gray-300 mb-2">No posts found</h4>
                <p className="text-gray-500 max-w-md mx-auto">
                  We couldn't find any posts tagged with "{selectedTag.name}". Try another tag or check back later!
                </p>
                <button 
                  onClick={() => setSelectedTag(null)}
                  className="mt-6 px-6 py-2 bg-gray-800 hover:bg-gray-700 text-cyan-400 rounded-full transition-all duration-300 border border-gray-700 hover:border-cyan-400/50"
                >
                  Clear filter
                </button>
              </div>
            )}

            {/* Posts Grid */}
            {!isLoading && posts.length > 0 && (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {posts.map((post) => (
                  <div 
                    key={post._id} 
                    className="group bg-gray-800/50 hover:bg-gray-800/80 p-6 rounded-2xl border border-gray-700 hover:border-cyan-400/30 transition-all duration-500 hover:shadow-xl hover:shadow-cyan-500/10 overflow-hidden relative"
                  >
                    <div className="absolute -inset-1 bg-gradient-to-r from-blue-600/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"></div>
                    
                    {/* Author Info */}
                    <div className="flex items-center mb-4 z-10 relative">
                      {post.authorImage && (
                        <img 
                          src={user?.photoURL} 
                          alt={user?.displayName || 'Author'} 
                          className="w-10 h-10 rounded-full object-cover border-2 border-gray-700 mr-3"
                        />
                      )}
                      <div>
                        <p className="text-sm font-medium text-gray-300">{post.authorName || 'Anonymous'}</p>
                        <p className="text-xs text-gray-500">{new Date(post.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                    
                    {/* Post Content */}
                    <div className="relative z-10">
                      <h4 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-cyan-400 transition-colors duration-300">
                        {post.title}
                      </h4>
                      <p className="text-gray-400 mb-5 line-clamp-3">
                        {post.description?.slice(0, 150)}...
                      </p>
                        <div className="w-[500px] h-[300px]l mx-auto p-2 bg-gray-900 rounded-lg shadow-lg">
                                    <div className="overflow-hidden rounded-lg border border-gray-800">
                                        <img
                                            src={post.authorImage}
                                            alt="Post"
                                            className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300 ease-in-out"
                                        />
                                    </div>
                                </div>
                      <div className="flex justify-between items-center">
                        <span className="px-3 py-1 bg-gray-700/50 text-cyan-400 text-xs font-semibold rounded-full border border-gray-600">
                          #{post.tag}
                        </span>
                        <Link to={`/post/${post._id}`}>
                        <button className="flex items-center text-sm text-cyan-400 hover:text-cyan-300 font-medium transition-colors duration-300 cursor-pointer">
                          Read more
                          <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                          </svg>
                        </button>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TagFilter;