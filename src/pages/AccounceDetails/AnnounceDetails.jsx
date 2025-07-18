import React from 'react';
import { useParams } from 'react-router-dom';
import useAxiosSecure from '../../hook/useAxiosSecure';
import { useQuery } from '@tanstack/react-query';
import { FaClock, FaUserCircle } from 'react-icons/fa';
import { MdArrowBack } from 'react-icons/md';
import { Link } from 'react-router-dom';

function AnnounceDetails() {
  const { id } = useParams();
  const axiosSecure = useAxiosSecure();

  const { data: announcement, isLoading, error } = useQuery({
    queryKey: ['announcement', id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/announcements/${id}`);
      return res.data;
    },
  });

  if (isLoading) return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="animate-pulse text-white">Loading announcement...</div>
    </div>
  );

  if (error) return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="text-red-400">Error loading announcement</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Back button */}
        <Link 
          to="/announcements" 
          className="flex items-center text-blue-400 hover:text-blue-300 mb-6 transition-colors"
        >
          <MdArrowBack className="mr-2" />
          Back to announcements
        </Link>

        {/* Announcement Card */}
        <div className="bg-gray-800 rounded-xl shadow-xl overflow-hidden border border-gray-700">
          {/* Header with author info */}
          <div className="p-6 border-b border-gray-700 flex items-start gap-4">
            {announcement.authorImage ? (
              <img
                src={announcement.authorImage}
                alt="Author"
                className="w-12 h-12 rounded-full border-2 border-blue-500 object-cover"
              />
            ) : (
              <FaUserCircle className="text-4xl text-gray-500" />
            )}
            <div>
              <h2 className="text-xl font-bold text-white">{announcement.authorName}</h2>
              <div className="flex items-center text-gray-400 text-sm mt-1">
                <FaClock className="mr-1.5" />
                <span>{new Date(announcement.createdAt).toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-4">
              {announcement.title}
            </h1>
            
            <div className="prose prose-invert max-w-none">
              <p className="text-gray-300 leading-relaxed whitespace-pre-line">
                {announcement.description}
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 bg-gray-750 border-t border-gray-700">
            <div className="flex justify-between items-center text-sm text-gray-400">
              <span>Announcement ID: {id}</span>
              <span className="text-blue-400">
                {announcement.read ? 'Read' : 'Unread'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AnnounceDetails;