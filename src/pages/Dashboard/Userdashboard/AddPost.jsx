import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import Select from 'react-select';
import useAxiosSecure from '../../../hook/useAxiosSecure';

const tagOptions = [
  { value: 'Technology', label: 'Technology' },
  { value: 'Health', label: 'Health' },
  { value: 'Education', label: 'Education' },
  { value: 'Sports', label: 'Sports' },
  { value: 'Entertainment', label: 'Entertainment' },
];

function AddPost() {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm();

  const axiosSecure = useAxiosSecure();
  const [selectedImage, setSelectedImage] = useState(null);
  const [uploading, setUploading] = useState(false);

  const onSubmit = async (data) => {
    if (!selectedImage) {
      alert('Please upload an author image.');
      return;
    }

    try {
      setUploading(true);

      // Step 1: Upload image
      const formData = new FormData();
      formData.append('image', selectedImage);

      const imageRes = await axiosSecure.post('/upload-image', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      const imageUrl = imageRes.data.imageUrl;

      // Step 2: Submit post with image URL
      const postData = {
        ...data,
        authorImage: imageUrl,
        tag: data.tag?.value,
        upVote: 0,
        downVote: 0,
      };

      const res = await axiosSecure.post('/users/posts', postData);
      console.log('Post submitted:', res.data);

      // reset();
      setSelectedImage(null);
    } catch (error) {
      console.error('Error submitting post:', error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 p-8 bg-base-200 shadow-lg rounded-lg text-white">
      <h2 className="text-3xl font-bold mb-6 text-center">Add New Post</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Author Name */}
        <div>
          <label className="block mb-1 font-semibold">Author Name</label>
          <input
            {...register('authorName', { required: 'Author name is required' })}
            className="input input-bordered w-full"
            placeholder="Enter your name"
          />
          {errors.authorName && (
            <p className="text-red-500 text-sm">{errors.authorName.message}</p>
          )}
        </div>

        {/* Author Email */}
        <div>
          <label className="block mb-1 font-semibold">Author Email</label>
          <input
            {...register('authorEmail', { required: 'Email is required' })}
            type="email"
            className="input input-bordered w-full"
            placeholder="Enter your email"
          />
          {errors.authorEmail && (
            <p className="text-red-500 text-sm">{errors.authorEmail.message}</p>
          )}
        </div>

        {/* Author Image Upload */}
        <div>
          <label className="block mb-1 font-semibold">Author Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setSelectedImage(e.target.files[0])}
            className="file-input file-input-bordered w-full"
          />
          {!selectedImage && (
            <p className="text-red-500 text-sm">Please upload an author image</p>
          )}
        </div>

        {/* Post Title */}
        <div>
          <label className="block mb-1 font-semibold">Post Title</label>
          <input
            {...register('title', { required: 'Title is required' })}
            className="input input-bordered w-full"
            placeholder="Enter post title"
          />
          {errors.title && (
            <p className="text-red-500 text-sm">{errors.title.message}</p>
          )}
        </div>

        {/* Post Description */}
        <div>
          <label className="block mb-1 font-semibold">Post Description</label>
          <textarea
            {...register('description', { required: 'Description is required' })}
            className="textarea textarea-bordered w-full"
            placeholder="Write your post content"
            rows={4}
          />
          {errors.description && (
            <p className="text-red-500 text-sm">{errors.description.message}</p>
          )}
        </div>

        {/* Tag Dropdown */}
        <div>
          <label className="block mb-1 font-semibold">Tag</label>
          <Controller
            name="tag"
            control={control}
            rules={{ required: 'Tag is required' }}
            render={({ field }) => (
              <Select
                {...field}
                options={tagOptions}
                placeholder="Select a tag"
                className="text-black"
              />
            )}
          />
          {errors.tag && (
            <p className="text-red-500 text-sm">{errors.tag.message}</p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="btn btn-primary w-full"
          disabled={uploading}
        >
          {uploading ? 'Submitting...' : 'Submit Post'}
        </button>
      </form>
    </div>
  );
}

export default AddPost;
