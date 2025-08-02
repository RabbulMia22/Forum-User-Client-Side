import React from 'react';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../../hook/useAxiosSecure';
import { useMutation, useQueryClient } from '@tanstack/react-query';

function ActiveUser({ id, isActive }) {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  const { mutate: toggleActiveStatus, isPending } = useMutation({
    mutationFn: async ({ id, isActive }) => {
      return await axiosSecure.patch(`/activeUsers/${id}`, { isActive });
    },
    onSuccess: (res) => {
      Swal.fire({
        icon: 'success',
        title: 'Updated!',
        text: res?.data?.message || 'User status updated',
        timer: 2000,
        showConfirmButton: false,
      });
      queryClient.invalidateQueries(['allusers']);
    },
    onError: (err) => {
      Swal.fire({
        icon: 'error',
        title: 'Error!',
        text: err.response?.data?.message || 'Failed to update status',
      });
    }
  });

  const handleClick = () => {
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

  return (
    <button
      onClick={handleClick}
      disabled={isPending}
      className={`px-3 py-1 rounded font-medium text-sm transition ${
        isActive
          ? 'bg-red-600 hover:bg-red-700 text-white'
          : 'bg-green-600 hover:bg-green-700 text-white'
      }`}
    >
      {isPending ? 'Updating...' : isActive ? 'Deactivate' : 'Activate'}
    </button>
  );
}

export default ActiveUser;
