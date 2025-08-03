import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import Select from 'react-select';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import useAxiosSecure from '../../../hook/useAxiosSecure';
import useAuth from '../../../hook/useAuth';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';


function AddPost() {
  const { register, handleSubmit, control, reset, formState: { errors } } = useForm();
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  const [selectedImage, setSelectedImage] = useState(null);
  const [uploading, setUploading] = useState(false);
  const navigate = useNavigate();
  const queryClient = useQueryClient();


  // Fetch user profile from backend
  const { data: userProfile, isLoading: profileLoading, isError: profileError } = useQuery({
    queryKey: ['userProfile', user?.email],
    queryFn: async () => {
      if (!user?.email) return null;

      try {
        const res = await axiosSecure.get(`/users/profile?email=${user?.email}`);
        return res.data;
      } catch (error) {
        if (error.response && error.response.status === 404) {
          // No profile found, return null instead of throwing
          return null;
        }
        throw error; // let other errors bubble up
      }
    },
    enabled: !!user?.email,
  });
  console.log('userProfile:', userProfile?.badge);


  const { data: alltags = [] } = useQuery({
    queryKey: ['tags'],
    queryFn: async () => {
      const res = await axiosSecure.get('/tags');
      return res.data;
    },
  });;

  // Fetch user's post count and badge (fallback to profile badge)
  const { data: userPostStatus = {}, isLoading: statusLoading, isError: statusError } = useQuery({
    queryKey: ['userPostStatus', user?.email],
    queryFn: async () => {
      if (!user?.email) return { count: 0, badge: 'Bronze Badge' };
      const res = await axiosSecure.get(`/posts/count?email=${user.email}`);
      return res.data;
    },
    enabled: !!user?.email,
    keepPreviousData: true,
    staleTime: 60 * 1000,
  });

  if (profileLoading || statusLoading) return <p className="text-center text-white">Loading...</p>;

  if (profileError)
    return (
      <div className="text-center text-red-500 mt-10">
        Error loading your profile.
      </div>
    );

  if (statusError)
    return (
      <div className="text-center text-red-500 mt-10">
        Error loading your post status.
      </div>
    );

  // Use badge from post status query, or fallback to userProfile badge, or default to Bronze
  const badge = userProfile?.badge || userPostStatus.badge || 'Bronze Badge';
  console.log('Badge:', badge);

  const count = Number(userPostStatus.count) || 0;

  // Determine if user can post
  const canPost = badge === 'Gold Badge' || (badge === 'Bronze Badge' && count < 5);

  const onSubmit = async (data) => {
    if (!canPost) {
      Swal.fire({
        icon: 'warning',
        title: 'Post Limit Reached',
        text: 'You cannot create more posts. Please upgrade your membership.',
      });
      return;
    }

    if (!selectedImage) {
      return Swal.fire({
        icon: 'warning',
        title: 'Image Missing',
        text: 'Please upload an author image.',
      });
    }

    try {
      setUploading(true);

      // Upload image
      const formData = new FormData();
      formData.append('image', selectedImage);
      const imageRes = await axiosSecure.post('/upload-image', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      const imageUrl = imageRes.data.imageUrl;

      // Prepare post data
      const postData = {
        ...data,
        authorImage: imageUrl,
        tag: data.tag,
        authorEmail: user.email,
        authorName: user.displayName,
        upVote: 0,
        downVote: 0,
        createdAt: new Date(),
      };
      const profileData = {
        email: user.email,
        displayName: user.displayName,
        badge: userProfile?.badge || "Bronze Badge",
        membership: userProfile?.membership || "No Membership",
        role: userProfile?.role || 'user',
        authorImage: imageUrl,
        createdAt: new Date(),
      };
      await axiosSecure.post('/users/profile', profileData);
      // Submit post
      const res = await axiosSecure.post('/users/posts', postData);

      if (res.data?.insertedId || res.data?.acknowledged) {
        Swal.fire({
          icon: 'success',
          title: 'Post Created',
          text: 'Your post was successfully added!',
        }).then(() => {
          queryClient.invalidateQueries(['userPostStatus', user.email]);
        });

        reset();
        setSelectedImage(null);
      }
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to create post.',
      });
    } finally {
      setUploading(false);
    }
  };

  if (!canPost) {
    return (
      <div className="max-w-xl mx-auto mt-20 text-center text-white space-y-6">
        <h2 className="text-3xl font-bold text-yellow-400">Post Limit Reached</h2>
        <p className="text-lg">Bronze members can post up to 5 times.</p>
        <p>Your current badge: <span className="font-semibold">{badge}</span></p>
        <button
          onClick={() => {
            Swal.fire({
              icon: 'info',
              title: 'Upgrade Required',
              text: 'Become a Gold Member to post unlimited content.',
              confirmButtonText: 'Go to Membership Page',
            }).then((res) => {
              if (res.isConfirmed) navigate('/membership');
            });
          }}
          className="btn btn-warning"
        >
          Become Gold Member
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto mt-10 p-8 bg-base-200 shadow-lg rounded-lg text-white">
      <h2 className="text-3xl font-bold mb-6 text-center">Add New Post</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div>
          <label className="block mb-1 font-semibold">Author Name</label>
          <input
            {...register('authorName', { required: 'Author name is required' })}
            className="input input-bordered w-full"
            placeholder="Enter your name"
            defaultValue={user?.displayName || ''}
          />
          {errors.authorName && <p className="text-red-500 text-sm">{errors.authorName.message}</p>}
        </div>

        <div>
          <label className="block mb-1 font-semibold">Author Email</label>
          <input
            {...register('authorEmail', { required: 'Email is required' })}
            type="email"
            className="input input-bordered w-full"
            placeholder="Enter your email"
            defaultValue={user?.email || ''}
          />
          {errors.authorEmail && <p className="text-red-500 text-sm">{errors.authorEmail.message}</p>}
        </div>

        <div>
          <label className="block mb-1 font-semibold">Author Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setSelectedImage(e.target.files[0])}
            className="file-input file-input-bordered w-full"
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Post Title</label>
          <input
            {...register('title', { required: 'Title is required' })}
            className="input input-bordered w-full"
            placeholder="Enter post title"
          />
          {errors.title && <p className="text-red-500 text-sm">{errors.title.message}</p>}
        </div>

        <div>
          <label className="block mb-1 font-semibold">Post Description</label>
          <textarea
            {...register('description', { required: 'Description is required' })}
            className="textarea textarea-bordered w-full"
            placeholder="Write your post content"
            rows={4}
          />
          {errors.description && <p className="text-red-500 text-sm">{errors.description.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-white mb-2">
            Select Tag
          </label>
          <select
            {...register("tag", { required: "Tag is required" })}
            name="tag"
            className="w-full px-4 py-2 rounded bg-gray-900 text-white border border-gray-700 focus:outline-none"
          >
            <option disabled selected value="">Select a tag</option>
            {Array.isArray(alltags) && alltags.map((tag) => (
              <option key={tag._id} value={tag.name}>
                {tag.name}
              </option>
            ))}
          </select>
          {errors.tag && <p className="text-red-500 text-sm">{errors.tag.message}</p>}
        </div>

        <button type="submit" disabled={uploading} className="btn btn-primary w-full">
          {uploading ? 'Submitting...' : 'Submit Post'}
        </button>
      </form>
    </div>
  );
}

export default AddPost;
