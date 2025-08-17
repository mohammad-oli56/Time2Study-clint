import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';

const OverviewPage = () => {
  // Demo data
  const activityData = [
    { month: 'Jan', sessions: 12, materials: 8 },
    { month: 'Feb', sessions: 15, materials: 10 },
    { month: 'Mar', sessions: 20, materials: 12 },
    { month: 'Apr', sessions: 18, materials: 15 },
    { month: 'May', sessions: 25, materials: 18 },
    { month: 'Jun', sessions: 30, materials: 22 },
  ];

  const roleDistribution = [
    { role: 'Student', count: 120 },
    { role: 'Tutor', count: 30 },
    { role: 'Admin', count: 5 },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-center">Dashboard Overview</h1>

      {/* Line Chart: Activity */}
      <div className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-xl font-semibold mb-4">Monthly Activity</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={activityData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="sessions" stroke="#3b82f6" activeDot={{ r: 8 }} />
            <Line type="monotone" dataKey="materials" stroke="#f97316" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Bar Chart: Role Distribution */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">Users by Role</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={roleDistribution}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="role" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="count" fill="#10b981" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default OverviewPage;
