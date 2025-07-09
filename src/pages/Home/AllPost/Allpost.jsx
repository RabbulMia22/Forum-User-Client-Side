// import React from 'react';
// import { useQuery } from '@tanstack/react-query';
// import useAxiosSecure from '../../../hook/useAxiosSecure';
// function AllPost() {
//   const axiosSecure = useAxiosSecure();

//   const { data: posts = [], isLoading, isError, error } = useQuery({
//     queryKey: ['allPosts'],
//     queryFn: async () => {
//       const res = await axiosSecure.get('/users/posts'); 
//       return res.data;
//     },
//   });

//   if (isLoading) {
//     return <p className="text-center text-white mt-10">Loading posts...</p>;
//   }

//   if (isError) {
//     return (
//       <p className="text-center text-red-500 mt-10">
//         Error loading posts: {error.message}
//       </p>
//     );
//   }

//   return (
//     <div className="max-w-5xl mx-auto p-6">
//       <h2 className="text-3xl font-bold text-white mb-6 text-center">All Posts</h2>
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         {posts.map((post) => (
//           <div key={post._id} className="bg-base-200 p-4 rounded-lg shadow text-white">
//             <div className="flex items-center gap-3 mb-3">
//               <img
//                 src={post.authorImage}
//                 alt={post.authorName}
//                 className="w-12 h-12 rounded-full object-cover"
//               />
//               <div>
//                 <p className="font-semibold">{post.authorName}</p>
//                 <p className="text-sm opacity-70">{post.authorEmail}</p>
//               </div>
//             </div>
//             <h3 className="text-xl font-bold mb-2">{post.title}</h3>
//             <p className="mb-2">{post.description}</p>
//             <div className="flex justify-between items-center text-sm mt-3">
//               <span className="badge badge-info">{post.tag}</span>
//               <div className="flex gap-3">
//                 <span>👍 {post.upVote}</span>
//                 <span>👎 {post.downVote}</span>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default AllPost;
