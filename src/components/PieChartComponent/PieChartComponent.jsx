import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from 'recharts';
import useAxiosSecure from '../../hook/useAxiosSecure';

const COLORS = ['#00BFFF', '#32CD32', '#FFD700']; // Sky blue, lime green, gold

const PieChartComponent = () => {
  const axiosSecure = useAxiosSecure();

  const { data: stats = {}, isLoading } = useQuery({
    queryKey: ['siteStats'],
    queryFn: async () => {
      const res = await axiosSecure.get('/site-stats');
      return res.data;
    }
  });

  const data = [
    { name: 'Users', value: stats.usersCount || 0 },
    { name: 'Posts', value: stats.postsCount || 0 },
    { name: 'Comments', value: stats.commentsCount || 0 },
  ];

  return (
    <div className="p-6 rounded-2xl shadow-lg bg-gradient-to-br from-gray-900 to-black text-white max-w-4xl mx-auto">
      <h2 className="text-2xl font-extrabold mb-6 text-center text-blue-400">📊 Forum Statistics</h2>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={100}
            dataKey="value"
            label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
            labelStyle={{ fill: '#fff' }}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ backgroundColor: '#1f2937', borderRadius: '8px', border: 'none', color: 'white' }}
            labelStyle={{ color: '#93c5fd' }}
          />
          <Legend 
            iconType="circle"
            layout="horizontal"
            verticalAlign="bottom"
            align="center"
            wrapperStyle={{ color: '#f9fafb', fontWeight: '500' }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PieChartComponent;
