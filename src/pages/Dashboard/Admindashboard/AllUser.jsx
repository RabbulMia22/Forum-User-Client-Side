import React, { useEffect, useState } from 'react';
import useAxiosSecure from '../../../hook/useAxiosSecure';
import useRole from '../../../hook/useRole';
import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import Swal from 'sweetalert2';

function AllUser() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const { role, roleLoading } = useRole();
  const [seeUser, setSeeUser] = useState([]);

  const { data: user = [], isLoading } = useQuery({
    queryKey: ['allusers'],
    queryFn: async () => {
      const res = await axiosSecure.get('/allusers');
      return res.data;
    }
  });

  // Mutation to toggle user active status
  const { mutate: toggleActiveStatus, isLoading: toggleLoading } = useMutation({
    mutationFn: async ({ id, isActive }) => {
      return await axiosSecure.patch(`/activeUsers/${id}`, { isActive });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['allusers']);
      Swal.fire({
        icon: 'success',
        title: 'Updated!',
        text: 'User status updated successfully.',
        timer: 1500,
        showConfirmButton: false,
      });
    },
    onError: () => {
      Swal.fire({
        icon: 'error',
        title: 'Oops!',
        text: 'Failed to update user status.',
      });
    }
  });

  useEffect(() => {
    if (user && role) {
      const filteredUsers = user.filter(u => u.role === "user");
      setSeeUser(filteredUsers);
    }
  }, [user, role]);

  const handleToggleClick = (id, isActive) => {
    Swal.fire({
      title: isActive ? 'Deactivate this user?' : 'Activate this user?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: isActive ? 'Deactivate' : 'Activate',
      confirmButtonColor: isActive ? '#d33' : '#3085d6',
      cancelButtonText: 'Cancel',
    }).then((result) => {
      if (result.isConfirmed) {
        toggleActiveStatus({ id, isActive: !isActive });
      }
    });
  };

  if (isLoading) {
    return <div className="flex justify-center items-center min-h-screen text-white">Loading...</div>;
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 text-white">All Users ({seeUser.length})</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {seeUser.map((u) => (
          <div
            key={u._id}
            className="bg-gray-800 text-white rounded-xl shadow-md p-5 transition-transform hover:scale-105"
          >
            <h3 className="text-xl font-semibold flex items-center gap-2">
              {u.name}
              {u.isActive ? (
                <span className="inline-block h-3 w-3 rounded-full bg-green-500" title="Active"></span>
              ) : (
                <span className="inline-block h-3 w-3 rounded-full bg-gray-500" title="Inactive"></span>
              )}
            </h3>
            <p className="text-sm text-gray-300">{u.email}</p>
            <p className="mt-2 text-sm font-medium text-green-400">Role: {u.role}</p>

            <button
              onClick={() => handleToggleClick(u._id, u.isActive)}
              disabled={toggleLoading}
              className={`mt-4 px-4 py-2 rounded font-semibold text-sm transition ${
                u.isActive
                  ? 'bg-red-600 hover:bg-red-700 text-white'
                  : 'bg-green-600 hover:bg-green-700 text-white'
              }`}
            >
              {toggleLoading ? 'Updating...' : u.isActive ? 'Deactivate' : 'Activate'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AllUser;
