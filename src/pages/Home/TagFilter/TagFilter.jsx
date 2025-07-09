import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../../hook/useAxiosSecure';

const availableTags = ['Technology', 'Health', 'Education', 'Sports', 'Entertainment'];

const TagFilter = () => {
  const axiosSecure = useAxiosSecure();
  const [selectedTag, setSelectedTag] = useState(null);

  const { data: posts = [], refetch, isLoading } = useQuery({
    queryKey: ['tagPosts', selectedTag],
    enabled: !!selectedTag,
    queryFn: async () => {
      const res = await axiosSecure.get(`/posts/search?tag=${selectedTag}`);
      return res.data;
    },
  });

  const handleTagClick = (tag) => {
    setSelectedTag(tag);
    refetch();
  };

  return (
    <div className="max-w-6xl mx-auto my-10 p-4">
      <h2 className="text-2xl font-bold text-white mb-4">Filter by Tags</h2>
      
      {/* Tags List */}
      <div className="flex flex-wrap gap-3 mb-6">
        {availableTags.map((tag) => (
          <button
            key={tag}
            onClick={() => handleTagClick(tag)}
            className={`badge p-3 cursor-pointer ${selectedTag === tag ? 'badge-primary' : 'badge-outline'}`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Posts */}
      {selectedTag && (
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Posts tagged: {selectedTag}</h3>
          {isLoading ? (
            <p className="text-white">Loading...</p>
          ) : posts.length === 0 ? (
            <p className="text-white">No posts found for this tag.</p>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {posts.map((post) => (
                <div key={post._id} className="bg-base-200 p-4 rounded shadow">
                  <h4 className="text-lg font-bold">{post.title}</h4>
                  <p>{post.description?.slice(0, 100)}...</p>
                  <div className="mt-2 text-sm opacity-80">{post.tag}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TagFilter;
