import React from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { auth } from '../firebase/firebaseConfig';


const axiosSecure = axios.create({
  baseURL: `https://forum-server-tawny.vercel.app`,
  withCredentials: true,
});
function useAxiosSecure() {

   const navigate = useNavigate();

  // Request interceptor to add fresh Firebase token
  axiosSecure.interceptors.request.use(
  async (config) => {
    if (auth.currentUser) {
      // get cached token without forcing refresh
      const token = await auth.currentUser.getIdToken();
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => Promise.reject(error)
);
  return axiosSecure;
}

export default useAxiosSecure;