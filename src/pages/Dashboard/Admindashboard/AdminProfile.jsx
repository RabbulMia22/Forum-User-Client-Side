import React from 'react';
import useAuth from '../../../hook/useAuth';
import useRole from '../../../hook/useRole';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../../hook/useAxiosSecure';
import PieChartComponent from '../../../components/PieChartComponent/PieChartComponent';
import AddTagForm from '../../../components/AddTagForm/AddTagForm';

const AdminProfile = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  const { role, roleLoading } = useRole();

  const userEmail = user?.email;
  
  const { data: dbUser = {}, isLoading, isError, error } = useQuery({
    queryKey: ['admin-profile', userEmail],
    enabled: !!userEmail,
    queryFn: async () => {
      const res = await axiosSecure.get(`/users/admin-profile?email=${userEmail}`);
      return res.data;
    }
  });

  if (isLoading || roleLoading) return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="animate-pulse text-xl">Loading your royal profile...</div>
    </div>
  );
  
  if (isError) return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="text-red-400 text-xl">❌ Error: {error.message}</div>
    </div>
  );
  
  if (!dbUser || Object.keys(dbUser).length === 0) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-yellow-400 text-xl">⚠️ Profile not found.</div>
      </div>
    );
  }

  return (
   <div>
     <div className=" text-white p-8">
      <div className="max-w-4xl mx-auto bg-gray-900 rounded-xl shadow-2xl overflow-hidden">
        {/* Header with gradient */}
        <div className="bg-gradient-to-r from-purple-900 via-pink-700 to-red-900 p-6">
          <h2 className="text-3xl font-bold">👑 Admin Profile</h2>
          <p className="text-gray-300">Your royal dashboard</p>
        </div>
        
        {/* Profile Content */}
        <div className="p-8 md:flex gap-8">
          {/* Profile Image */}
          <div className="md:w-1/3 flex flex-col items-center mb-6 md:mb-0">
            <img 
              src={dbUser.authorImage} 
              alt="Admin" 
              className="w-48 h-48 rounded-full object-cover border-4 border-purple-600 shadow-lg"
            />
            <div className="mt-4 text-center">
              <p className="text-xl font-semibold">{dbUser.displayName}</p>
              <p className="text-purple-400">{dbUser.role}</p>
            </div>
          </div>
          
          {/* Profile Details */}
          <div className="md:w-2/3 space-y-6">
            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-4 text-purple-400 border-b border-gray-700 pb-2">
                Personal Information
              </h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <span className="w-32 text-gray-400">Email:</span>
                  <span className="font-medium">{dbUser.email}</span>
                </div>
                <div className="flex items-center">
                  <span className="w-32 text-gray-400">Role:</span>
                  <span className="font-medium text-yellow-400">{dbUser.role}</span>
                </div>
                <div className="flex items-center">
                  <span className="w-32 text-gray-400">Badge:</span>
                  <span className="font-medium">
                    {dbUser.badge ? (
                      <span className="bg-purple-600 px-3 py-1 rounded-full text-sm">
                        {dbUser.badge}
                      </span>
                    ) : (
                      'None'
                    )}
                  </span>
                </div>
              </div>
            </div>
            
            {/* Additional sections can be added here */}
            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-4 text-purple-400 border-b border-gray-700 pb-2">
                Admin Privileges
              </h3>
              <p className="text-gray-300">
                As an administrator, you have full access to manage all aspects of the system.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div>
      <AddTagForm />
    </div>
    <div className='mt-8'>
      <PieChartComponent />
    </div>
   </div>
  );
};

export default AdminProfile;