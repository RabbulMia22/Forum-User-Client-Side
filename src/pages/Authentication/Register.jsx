import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../../hook/useAuth";
import useAxiosSecure from "../../hook/useAxiosSecure";
import SocialLoging from "../../components/SocialLoging/SocialLoging";
import Swal from "sweetalert2";

function Register() {
  const { register: registerUser, handleSubmit, reset } = useForm();
  const [preview, setPreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const { loginWithEmailAndPassword, updateProfilePicture } = useAuth();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();


  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    const reader = new FileReader();
    reader.onloadend = () => setPreview(reader.result);
    reader.readAsDataURL(file);
  };

  const onSubmit = async (data) => {
    try {
      // 1. Create user with email and password (you need a register function, I assume you have one)
      const userCredential = await loginWithEmailAndPassword(data.email, data.password);
      const user = userCredential.user;

      let imageUrl = "";

      // 2. Upload image to backend if any
      if (imageFile) {
        const formData = new FormData();
        formData.append("image", imageFile);

        const res = await axiosSecure.post("/upload-image", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });

        imageUrl = res.data.imageUrl;
        console.log("Image uploaded successfully:", imageUrl);
      }

      // 3. Update user profile in Firebase/auth with name and photo
      await updateProfilePicture(user, {
        displayName: data.name,
        photoURL: imageUrl,
      });

      // 4. Save user profile to your backend database
      const existingProfile = await axiosSecure.get(`/users/profile?email=${data.email}`);

      if (!existingProfile?.data) {
        // 2. Only create profile if not exists
        const userData = {
          displayName: data.name,
          email: data.email,
          badge: "Bronze Badge",
          membership: false,
          imageUrl: imageUrl,
        };

        await axiosSecure.post("/users/profile", userData);
      }

      Swal.fire("Success!", "Profile created successfully", "success");

      reset();
      setImageFile(null);
      setPreview(null);
      navigate("/"); // navigate to home or login page after register
    } catch (error) {
      console.error("Error creating profile:", error);
      Swal.fire("Error", error.message || "Failed to create profile", "error");
    }
  };




  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-gray-800 text-white p-8 rounded-2xl shadow-lg space-y-6">
        <h2 className="text-3xl font-bold text-center text-blue-400">
          Create an Account
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-sm text-gray-300">
              Name
            </label>
            <input
              type="text"
              id="name"
              {...registerUser("name", { required: true })}
              className="input input-bordered w-full bg-gray-700"
              placeholder="John Doe"
            />
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm text-gray-300">
              Email
            </label>
            <input
              type="email"
              id="email"
              {...registerUser("email", { required: true })}
              className="input input-bordered w-full bg-gray-700"
              placeholder="you@example.com"
            />
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-sm text-gray-300">
              Password
            </label>
            <input
              type="password"
              id="password"
              {...registerUser("password", { required: true })}
              className="input input-bordered w-full bg-gray-700"
              placeholder="••••••••"
            />
          </div>

          {/* Image Upload */}
          <div>
            <label htmlFor="image" className="block text-sm text-gray-300 mb-1">
              Upload Profile Image
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="file-input file-input-bordered w-full bg-gray-700"
            />
            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="mt-3 w-20 h-20 object-cover rounded-full border border-gray-500"
              />
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md font-semibold"
          >
            Register
          </button>
        </form>

        <p className="text-center text-sm text-gray-400">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-400 hover:underline">
            Login
          </Link>
        </p>

        <SocialLoging />
      </div>
    </div>
  );
}

export default Register;
