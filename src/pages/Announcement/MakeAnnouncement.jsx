import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../hook/useAxiosSecure';
import { FaBullhorn, FaUser, FaUpload, FaSpinner } from 'react-icons/fa';
import { RiText, RiArticleLine } from 'react-icons/ri';

const MakeAnnouncement = () => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const  axiosSecure  = useAxiosSecure();
  const [uploading, setUploading] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (data) => {
    try {
      setUploading(true);

      // Upload image file first
      const formData = new FormData();
      formData.append('image', data.image[0]);

      const uploadRes = await axiosSecure.post('/upload-image', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      const imageUrl = uploadRes.data.imageUrl;

      // Now send the announcement data with uploaded image URL
      const announcement = {
        authorImage: imageUrl,
        authorName: data.authorName,
        title: data.title,
        description: data.description,
      };

      const res = await axiosSecure.post('/announcements', announcement);

      if (res.data.insertedId) {
        Swal.fire({
          title: 'Success!',
          text: 'Announcement created successfully',
          icon: 'success',
          background: '#1f2937',
          color: '#fff',
          confirmButtonColor: '#f59e0b',
        });
        reset();
        setPreviewImage(null);
      }
    } catch (err) {
      console.error(err);
      Swal.fire({
        title: 'Error',
        text: 'Failed to create announcement',
        icon: 'error',
        background: '#1f2937',
        color: '#fff',
        confirmButtonColor: '#f59e0b',
      });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center bg-gradient-to-r from-purple-500 to-purple-800 p-4 rounded-full shadow-lg mb-4">
            <FaBullhorn className="text-2xl text-gray-900" />
          </div>
          <h1 className="text-3xl font-extrabold text-purple-400 mb-2">Create New Announcement</h1>
          <p className="text-gray-400">Share important updates with your community</p>
        </div>

        {/* Form Card */}
        <div className="bg-gray-800 rounded-xl shadow-2xl overflow-hidden border border-gray-700">
          <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-6">
            {/* Image Upload */}
            <div>
              <label className=" text-sm font-medium text-purple-400 mb-3 flex items-center">
                <FaUpload className="mr-2" />
                Author Image
              </label>
              <div className="flex items-center space-x-6">
                <div className="flex-shrink-0">
                  {previewImage ? (
                    <img
                      src={previewImage}
                      alt="Preview"
                      className="h-20 w-20 rounded-full object-cover border-2 border-purple-500"
                    />
                  ) : (
                    <div className="h-20 w-20 rounded-full bg-gray-700 border-2 border-dashed border-purple-500 flex items-center justify-center">
                      <FaUser className="text-2xl text-gray-500" />
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <div className="relative">
                    <input
                      type="file"
                      id="image-upload"
                      accept="image/*"
                      {...register('image', { required: true })}
                      onChange={handleImageChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <label
                      htmlFor="image-upload"
                      className="block w-full px-4 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg cursor-pointer transition duration-200"
                    >
                      <div className="flex items-center justify-center space-x-2">
                        <FaUpload />
                        <span>{previewImage ? 'Change Image' : 'Upload Image'}</span>
                      </div>
                    </label>
                  </div>
                  {errors.image && (
                    <p className="mt-1 text-sm text-red-400">Author image is required</p>
                  )}
                </div>
              </div>
            </div>

            {/* Author Name */}
            <div>
              <label className=" text-sm font-medium text-purple-400 mb-3 flex items-center">
                <FaUser className="mr-2" />
                Author Name
              </label>
              <input
                type="text"
                {...register('authorName', { required: true })}
                placeholder="Enter your name"
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 text-white placeholder-gray-400 transition duration-200"
              />
              {errors.authorName && (
                <p className="mt-1 text-sm text-red-400">Author name is required</p>
              )}
            </div>

            {/* Title */}
            <div>
              <label className="text-sm font-medium text-purple-400 mb-3 flex items-center">
                <RiText className="mr-2" />
                Announcement Title
              </label>
              <input
                type="text"
                {...register('title', { required: true })}
                placeholder="Enter announcement title"
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 text-white placeholder-gray-400 transition duration-200"
              />
              {errors.title && (
                <p className="mt-1 text-sm text-red-400">Title is required</p>
              )}
            </div>

            {/* Description */}
            <div>
              <label className="text-sm font-medium text-purple-400 mb-3 flex items-center">
                <RiArticleLine className="mr-2" />
                Announcement Details
              </label>
              <textarea
                rows={5}
                {...register('description', { required: true })}
                placeholder="Write your announcement details here..."
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 text-white placeholder-gray-400 transition duration-200"
              ></textarea>
              {errors.description && (
                <p className="mt-1 text-sm text-red-400">Description is required</p>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={uploading}
                className={`w-full flex items-center justify-center px-6 py-3 rounded-lg font-bold transition duration-200 ${
                  uploading
                    ? 'bg-yellow-700 cursor-not-allowed'
                    : 'bg-purple-500 hover:from-yellow-600 hover:to-purple-700 shadow-lg'
                }`}
              >
                {uploading ? (
                  <>
                    <FaSpinner className="animate-spin mr-2" />
                    Publishing...
                  </>
                ) : (
                  <>
                    <FaBullhorn className="mr-2" />
                    Publish Announcement
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default MakeAnnouncement;