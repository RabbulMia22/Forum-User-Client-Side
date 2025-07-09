import React, { useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../../hook/useAxiosSecure';
import { useEffect } from 'react';

const fetchPostsByTag = async (axiosSecure, tag) => {
  const res = await axiosSecure.get(`/posts/search?tag=${tag}`);
  return res.data;
};

const Banner = () => {
  const [searchTag, setSearchTag] = useState('');
  const [submittedTag, setSubmittedTag] = useState('');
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
    enabled: false, // will be manually triggered
  });

 const handleSearch = () => {
  if (!searchTag.trim()) return;
  setSubmittedTag(searchTag.trim());
};

useEffect(() => {
  if (submittedTag) {
    refetch(); 
  }
}, [submittedTag, refetch]);

  return (
    <section className="bg-gradient-to-r from-primary to-secondary text-white py-20 container mx-auto rounded-2xl mt-2">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to ForumX</h1>
        <p className="text-lg md:text-xl mb-8">Search for topics using tags</p>

        {/* Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <input
            type="text"
            value={searchTag}
            onChange={(e) => setSearchTag(e.target.value)}
            placeholder="Search by tag (e.g. react, mongodb)..."
            className="input input-bordered w-full max-w-md text-white"
          />
          <button onClick={handleSearch} className="btn btn-accent">
            <FaSearch className="mr-2" /> Search
          </button>
        </div>
      </div>

      {/* Results Section */}
      <div className="mt-16 max-w-6xl mx-auto px-4">
        {isLoading && <p className="text-center text-white">🔄 Searching...</p>}
        {isError && <p className="text-center text-red-500">❌ {error?.message || 'Search failed'}</p>}

        {!isLoading && submittedTag && results.length === 0 && (
          <p className="text-center text-white">No posts found for tag: <span className="font-bold">{submittedTag}</span></p>
        )}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {results.map((post) => (
            <div key={post._id} className="card bg-base-100 shadow-md">
              <div className="card-body">
                <div className="flex items-center gap-3 mb-3">
                  <img
                    src={post.authorImage}
                    alt={post.authorName}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-bold">{post.authorName}</h3>
                    <p className="text-xs text-gray-500">{post.authorEmail}</p>
                  </div>
                </div>

                <h2 className="card-title">{post.title}</h2>
                <p className="text-sm">{post.description?.slice(0, 80)}...</p>

                <div className="mt-2 flex flex-wrap gap-2">
                  <span className="badge badge-primary">{post.tag}</span>
                  <span className="badge">👍 {post.upVote}</span>
                  <span className="badge">👎 {post.downVote}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Banner;
