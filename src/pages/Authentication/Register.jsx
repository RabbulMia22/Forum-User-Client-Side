import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { FaGoogle } from "react-icons/fa";
import { Link } from "react-router-dom";
import  useAuth  from "../../hook/useAuth"; 

function Register() {
  const { register, handleSubmit, reset } = useForm();
  const [preview, setPreview] = useState(null);
  const {loginWithEmailAndPassword, updateProfilePicture} = useAuth();

  const onSubmit = (data) => {
    console.log(data);
    const { name, email, password, image } = data;
    loginWithEmailAndPassword(email, password, name)
    .then((userCredential) => {
      const user = userCredential.user
      console.log("User created:", user);
      const userProfile = {
        displayName: name || user.displayName,
        photoURL: preview || user.photoURL,
      };
      updateProfilePicture(userProfile)
        .then(() => {
          console.log("Profile updated:", userProfile);
        })
        .catch((error) => {
          console.error("Error updating profile:", error);
        });
    })
    reset();
    setPreview(null);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-gray-800 text-white p-8 rounded-2xl shadow-lg space-y-6">
        <h2 className="text-3xl font-bold text-center text-blue-400">Create an Account</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm text-gray-300">
              Name
            </label>
            <input
              type="text"
              id="name"
              {...register("name")}
              className="w-full mt-1 px-4 py-2 bg-gray-700 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="John Doe"
              required
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm text-gray-300">
              Email
            </label>
            <input
              type="email"
              id="email"
              {...register("email")}
              className="w-full mt-1 px-4 py-2 bg-gray-700 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="you@example.com"
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm text-gray-300">
              Password
            </label>
            <input
              type="password"
              id="password"
              {...register("password")}
              className="w-full mt-1 px-4 py-2 bg-gray-700 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="••••••••"
              required
            />
          </div>

          <div>
            <label htmlFor="image" className="block text-sm text-gray-300 mb-1">
              Upload Profile Image
            </label>
            <input
              type="file"
              id="image"
              accept="image/*"
              {...register("image")}
              onChange={handleImageChange}
              className="block w-full text-sm text-gray-400
                         file:mr-4 file:py-2 file:px-4
                         file:rounded-md file:border-0
                         file:text-sm file:font-semibold
                         file:bg-blue-600 file:text-white
                         hover:file:bg-blue-700"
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

      </div>
    </div>
  );
}

export default Register;
