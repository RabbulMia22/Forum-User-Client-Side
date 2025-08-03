import React from 'react';
import { FcGoogle } from 'react-icons/fc';

import { useLocation, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../hook/useAxiosSecure';
import useAuth from '../../hook/useAuth';

const SocialLogin = () => {
  const { googleLogin } = useAuth();
  const navigate = useNavigate();
  const axiosSecure = useAxiosSecure();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  const handleGoogleLogin = async () => {
    try {
      const result = await googleLogin();
      const user = result.user;
      console.log('Google login result:', user);

        await axiosSecure.post('/users/profile', {
          displayName: user.displayName,
          email: user.email,
          badge: 'Bronze Badge',
          membership: false,
          imageUrl: user.photoURL,
        });

        await axiosSecure.post('/users/profile-image', {
          email: user.email,
          imageUrl: user.photoURL,
        });

      Swal.fire('Success', 'Logged in with Google!', 'success');
      navigate(from, { replace: true });

    } catch (error) {
      Swal.fire('Error', error.message, 'error');
    }
  };




  return (
    <div className="mt-6 text-center">
      <button onClick={handleGoogleLogin} className="btn btn-outline w-full">
        <FcGoogle className="text-2xl mr-2" />
        Continue with Google
      </button>
    </div>
  );
};

export default SocialLogin;
