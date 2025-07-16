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

  const onSubmit = async (data) => {
    const { name, email, password } = data;

    try {
      // 1. Create Firebase user
      await loginWithEmailAndPassword(email, password, name);

      // 2. Upload image if available
      let photoURL = "";
      if (imageFile) {
        const formData = new FormData();
        formData.append("image", imageFile);

        const res = await axiosSecure.post("/upload-image", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });

        photoURL = res.data.imageUrl;
      }

      // 3. Update Firebase profile
      await updateProfilePicture(name, photoURL);

      // 4. Store user profile in DB
      const userData = {
        displayName: name,
        email,
        badge: "Bronze Badge",
        membership: false,
      };

      await axiosSecure.post("/users/profile", userData);

      Swal.fire("Success", "Account created successfully!", "success");
      reset();
      setPreview(null);
      setImageFile(null);
      navigate("/");
    } catch (error) {
      console.error("Register error:", error);
      Swal.fire("Error", error.message || "Registration failed", "error");
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImageFile(file);

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
    };
    reader.readAsDataURL(file);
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
