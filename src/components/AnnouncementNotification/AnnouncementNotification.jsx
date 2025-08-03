import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { FaBell } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import useAxiosSecure from '../../hook/useAxiosSecure';

const AnnouncementNotification = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

 const { data: announcements = [], isLoading } = useQuery({
  queryKey: ['announcements'],
  queryFn: async () => {
    const res = await axiosSecure.get('/announcements');
    return res.data;
  },
  select: (data) => Array.isArray(data.data) ? data.data : [],
});

  const unread = announcements.filter((a) => !a.read);
  const read = announcements.filter((a) => a.read);

  const markAsRead = useMutation({
    mutationFn: async (id) => {
      await axiosSecure.patch(`/announcements/${id}/read`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['announcements']);
    },
  });

  const handleClick = async (id, alreadyRead) => {
    if (!alreadyRead) {
      await markAsRead.mutateAsync(id);
    }
  };

  return (
    <div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className="btn btn-ghost relative">
        <FaBell className="text-2xl" />
        {!isLoading && unread.length > 0 && (
          <span className="badge badge-sm bg-red-600 text-white absolute -top-1 -right-1">
            {unread.length}
          </span>
        )}
      </div>

      <ul
        tabIndex={0}
        className="dropdown-content menu p-2 shadow-lg bg-base-100 rounded-box w-72 max-h-96 overflow-y-auto z-[100]"
      >
        {
          unread.map((a) => (
            <li key={a._id}>
              <Link
                to={`/announcement/${a._id}`}
                onClick={() => handleClick(a._id, false)}
                className="text-sm font-semibold text-black hover:text-blue-600"
              >
                {a.title}
              </Link>
            </li>
          ))
        }

        {read.length > 0 && (
          <>
            {read.map((a) => (
              <li key={a._id}>
                <Link
                  to="allannouncement"
                  onClick={() => handleClick(a._id, true)}
                  className="text-sm text-gray-500 hover:text-blue-600"
                >
                  {a.title}
                </Link>
              </li>
            ))}
          </>
        )}
      </ul>
    </div>
  );
};

export default AnnouncementNotification;
