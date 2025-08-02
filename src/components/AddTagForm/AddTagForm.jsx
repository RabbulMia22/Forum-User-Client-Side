import { useForm } from 'react-hook-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import useAxiosSecure from '../../hook/useAxiosSecure';
import Swal from 'sweetalert2';

const AddTagForm = () => {
  const { register, handleSubmit, reset } = useForm();
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  const { mutateAsync } = useMutation({
    mutationFn: async (data) => {
      const res = await axiosSecure.post('/tags', data);
      return res.data;
    },
    onSuccess: () => {
      Swal.fire({
        icon: 'success',
        title: 'Tag Added!',
        text: '✅ New tag has been added successfully.',
        timer: 2000,
        showConfirmButton: false,
      });
      queryClient.invalidateQueries(['tags']);
      reset();
    },
    onError: (error) => {
      Swal.fire({
        icon: 'error',
        title: 'Failed!',
        text: error?.response?.data?.message || 'Something went wrong.',
      });
    }
  });

  const onSubmit = async (data) => {
    if (!data.name.trim()) {
      return Swal.fire({
        icon: 'warning',
        title: 'Oops!',
        text: 'Tag name cannot be empty.',
      });
    }
    await mutateAsync(data);
  };

  return (
    <div className="bg-gray-800 text-white p-6 rounded-xl shadow-lg mt-6 max-w-4xl mx-auto">
      <h2 className="text-xl font-bold mb-4">➕ Add New Tag</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input
          {...register('name')}
          type="text"
          placeholder="Enter tag name"
          className="w-full px-4 py-2 bg-gray-700 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="w-full bg-blue-500 hover:bg-blue-600 transition text-white font-bold py-2 px-4 rounded"
        >
          Add Tag
        </button>
      </form>
    </div>
  );
};

export default AddTagForm;
