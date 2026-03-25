import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { CheckCircle, Clock, Award, Flame, AlertCircle, BarChart2 } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [rewards, setRewards] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [tasksRes, rewardsRes] = await Promise.all([
          axios.get('http://localhost:5001/api/tasks'),
          axios.get('http://localhost:5001/api/rewards')
        ]);
        setTasks(tasksRes.data);
        setRewards(rewardsRes.data);
      } catch (err) {
        console.error('Failed to fetch dashboard data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const stats = [
    { label: 'Productivity Score', value: '85%', icon: BarChart2, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Tasks Completed', value: tasks.filter(t => t.status === 'Completed').length, icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Study Streak', value: `${rewards?.streak || 0} Days`, icon: Flame, color: 'text-orange-600', bg: 'bg-orange-50' },
    { label: 'Reward Points', value: rewards?.points || 0, icon: Award, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  const chartData = [
    { name: 'Mon', hours: 4 },
    { name: 'Tue', hours: 3 },
    { name: 'Wed', hours: 6 },
    { name: 'Thu', hours: 4 },
    { name: 'Fri', hours: 5 },
    { name: 'Sat', hours: 2 },
    { name: 'Sun', hours: 1 },
  ];

  if (loading) return <Layout><div>Loading Dashboard...</div></Layout>;

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Hello, {user?.full_name}! 👋</h1>
        <p className="text-slate-500">Here's what's happening with your studies today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center`}>
              <div className={stat.color}><stat.icon size={24} /></div>
            </div>
            <div>
              <p className="text-sm text-slate-500">{stat.label}</p>
              <p className="text-xl font-bold text-slate-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Weekly Progress & Today's Tasks */}
        <div className="lg:col-span-2 space-y-8">
          {/* Chart Section */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h2 className="text-lg font-bold text-slate-900 mb-6">Weekly Study Progress</h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    cursor={{ fill: '#f1f5f9' }}
                  />
                  <Bar dataKey="hours" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={32} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Today's Tasks */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold text-slate-900">Today's Tasks</h2>
              <button className="text-blue-600 text-sm font-semibold hover:underline">View All</button>
            </div>
            <div className="space-y-4">
              {tasks.filter(t => t.status === 'Active').slice(0, 3).map((task) => (
                <div key={task.id} className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <div className={`w-2 h-12 rounded-full ${task.priority === 'High' ? 'bg-red-500' : task.priority === 'Medium' ? 'bg-yellow-500' : 'bg-green-500'}`} />
                  <div className="flex-1">
                    <h3 className="font-semibold text-slate-900">{task.title}</h3>
                    <p className="text-sm text-slate-500">{task.subject} • Due {new Date(task.due_date).toLocaleDateString()}</p>
                  </div>
                  <div className="text-sm font-medium text-slate-600">{task.progress}%</div>
                </div>
              ))}
              {tasks.filter(t => t.status === 'Active').length === 0 && (
                <p className="text-center text-slate-500 py-4">No active tasks for today!</p>
              )}
            </div>
          </div>
        </div>

        {/* Right Column - Alerts & Deadlines */}
        <div className="space-y-8">
          {/* Risk Alert */}
          <div className="bg-red-50 p-6 rounded-2xl border border-red-100">
            <div className="flex items-center gap-3 text-red-600 mb-2">
              <AlertCircle size={20} />
              <h2 className="font-bold">Risk Alert</h2>
            </div>
            <p className="text-sm text-red-700">
              You have 3 tasks overdue! Complete them to maintain your study streak and productivity score.
            </p>
          </div>

          {/* Upcoming Deadlines */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h2 className="text-lg font-bold text-slate-900 mb-6">Upcoming Deadlines</h2>
            <div className="space-y-4">
              {tasks.filter(t => t.status === 'Active').sort((a, b) => new Date(a.due_date) - new Date(b.due_date)).slice(0, 3).map((task) => (
                <div key={task.id} className="flex flex-col gap-1">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-slate-900">{task.title}</span>
                    <span className="text-slate-500">{new Date(task.due_date).toLocaleDateString()}</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-500 rounded-full" 
                      style={{ width: `${task.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
