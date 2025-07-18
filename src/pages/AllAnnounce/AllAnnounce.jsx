import React from 'react';
import useAxiosSecure from '../../hook/useAxiosSecure';
import { useQuery } from '@tanstack/react-query';
import { FaBullhorn, FaCalendarAlt, FaUser } from 'react-icons/fa';
import { MdOutlineAnnouncement } from 'react-icons/md';
import { Link } from 'react-router-dom';

function AllAnnounce() {
  const axiosSecure = useAxiosSecure();
  const { data: announcements = [], isLoading, error } = useQuery({
    queryKey: ['announcements'],
    queryFn: async () => {
      const res = await axiosSecure.get('/announcements');
      return res.data;
    },
  });

  if (isLoading) return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="flex flex-col items-center text-blue-400">
        <FaBullhorn className="text-4xl animate-pulse mb-3" />
        <span>Loading announcements...</span>
      </div>
    </div>
  );

  if (error) return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="text-red-400 flex flex-col items-center">
        <MdOutlineAnnouncement className="text-4xl mb-3" />
        <span>Failed to load announcements</span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
   
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-full mb-4">
            <FaBullhorn className="text-2xl text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">All Announcements</h1>
          <p className="text-gray-400">
            {announcements.length} {announcements.length === 1 ? 'announcement' : 'announcements'} available
          </p>
        </div>

        {/* Announcements List */}
        <div className="space-y-6">
          {announcements.length === 0 ? (
            <div className="bg-gray-800 rounded-xl p-8 text-center border border-dashed border-gray-700">
              <MdOutlineAnnouncement className="mx-auto text-4xl text-gray-500 mb-4" />
              <h3 className="text-xl font-medium text-gray-300 mb-2">No announcements yet</h3>
              <p className="text-gray-500">Check back later for updates</p>
            </div>
          ) : (
            announcements.map((a) => (
               
              <div
                key={a._id}
                className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-700 hover:border-blue-500"
              >
               <Link to ={`/announcement/${a._id}`} className="no-underline" key={a._id}>
                <div className="p-6 flex flex-col md:flex-row gap-6">
                  <div className="flex-shrink-0">
                    {a.authorImage ? (
                      <img
                        src={a.authorImage}
                        alt={a.authorName}
                        className="w-16 h-16 rounded-full object-cover border-2 border-blue-500"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-full bg-gray-700 border-2 border-blue-500 flex items-center justify-center">
                        <FaUser className="text-2xl text-gray-400" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                      <h2 className="text-xl font-semibold text-white">{a.title}</h2>
                      <div className="flex items-center text-sm text-blue-400">
                        <FaCalendarAlt className="mr-1.5" />
                        <span>{new Date(a.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <p className="mt-3 text-gray-300 whitespace-pre-line">{a.description}</p>
                    <div className="mt-4 flex items-center text-sm text-gray-400">
                      <FaUser className="mr-1.5" />
                      <span>Posted by {a.authorName}</span>
                    </div>
                  </div>
                </div>
                </Link>
              </div>
              
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default AllAnnounce;